package reverseproxy

import (
	"context"
	"errors"
	"io"
	"net"
	"net/http"
	"regexp"
	"sync"
	"syscall"

	"github.com/caddyserver/caddy/v2/modules/caddyhttp"
	"go.uber.org/zap"
)

var wsCloseRequestID = regexp.MustCompile(`^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$`)

type wsCloseEvidence struct {
	once      sync.Once
	logger    *zap.Logger
	requestID string
	hop       string
	phase     string
	protocol  string
}

func newWsCloseEvidence(logger *zap.Logger, r *http.Request) *wsCloseEvidence {
	if r.URL.Path != "/ws" || !isWebsocket(r) {
		return nil
	}
	hop, _ := caddyhttp.GetVar(r.Context(), "ws_close_hop").(string)
	switch hop {
	case "public-edge", "relayed-edge", "peer-relay", "origin":
	default:
		return nil
	}
	id := r.URL.Query().Get("requestId")
	if !wsCloseRequestID.MatchString(id) {
		return nil
	}
	phase, _ := caddyhttp.GetVar(r.Context(), "edge_phase").(string)
	return &wsCloseEvidence{
		logger: logger.Named("ws_close"), requestID: id, hop: hop, phase: phase, protocol: r.Proto,
	}
}

func (e *wsCloseEvidence) record(side, operation, result string) {
	if e == nil {
		return
	}
	e.once.Do(func() {
		e.logger.Info("websocket tunnel ended",
			zap.String("ws_request_id", e.requestID),
			zap.String("hop", e.hop),
			zap.String("route_phase", e.phase),
			zap.String("http_protocol", e.protocol),
			zap.String("side", side),
			zap.String("operation", operation),
			zap.String("result", result),
		)
	})
}

func (e *wsCloseEvidence) wrap(conn io.ReadWriteCloser, side string) io.ReadWriteCloser {
	if e == nil {
		return conn
	}
	return &wsCloseConnection{ReadWriteCloser: conn, evidence: e, side: side}
}

type wsCloseConnection struct {
	io.ReadWriteCloser
	evidence *wsCloseEvidence
	side     string
}

func (c *wsCloseConnection) Read(p []byte) (int, error) {
	n, err := c.ReadWriteCloser.Read(p)
	if err != nil {
		c.evidence.record(c.side, "read", wsCloseResult(err))
	}
	return n, err
}

func (c *wsCloseConnection) Write(p []byte) (int, error) {
	n, err := c.ReadWriteCloser.Write(p)
	if err != nil {
		c.evidence.record(c.side, "write", wsCloseResult(err))
	}
	return n, err
}

func wsCloseResult(err error) string {
	var netErr net.Error
	switch {
	case errors.Is(err, io.EOF):
		return "eof"
	case errors.Is(err, syscall.ECONNRESET):
		return "reset"
	case errors.Is(err, syscall.EPIPE):
		return "broken-pipe"
	case errors.Is(err, context.Canceled):
		return "cancelled"
	case errors.Is(err, net.ErrClosed):
		return "connection-closed"
	case errors.As(err, &netErr) && netErr.Timeout():
		return "timeout"
	default:
		return "io-error"
	}
}
