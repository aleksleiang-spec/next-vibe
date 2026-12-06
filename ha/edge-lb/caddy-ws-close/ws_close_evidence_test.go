package reverseproxy

import (
	"bufio"
	"context"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"syscall"
	"testing"
	"time"

	"github.com/caddyserver/caddy/v2/modules/caddyhttp"
	"go.uber.org/zap"
	"go.uber.org/zap/zaptest/observer"
)

const fixtureWsRequestID = "00000000-0000-4000-8000-000000000001"

func TestWsCloseUpgradeObservesTheFirstSide(t *testing.T) {
	for _, side := range []string{"downstream", "upstream"} {
		t.Run(side, func(t *testing.T) {
			core, observed := observer.New(zap.InfoLevel)
			logger := zap.New(core)
			handler := &Handler{
				logger:        logger,
				connections:   make(map[io.ReadWriteCloser]openConnection),
				connectionsMu: new(sync.Mutex),
			}
			upstream, upstreamPeer := net.Pipe()
			defer upstream.Close()
			defer upstreamPeer.Close()
			done := make(chan struct{})
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				defer close(done)
				var streams sync.WaitGroup
				r = r.WithContext(context.WithValue(r.Context(), caddyhttp.VarsCtxKey, map[string]any{
					"ws_close_hop": "origin",
				}))
				res := &http.Response{
					StatusCode: http.StatusSwitchingProtocols,
					Header:     http.Header{"Connection": {"Upgrade"}, "Upgrade": {"websocket"}},
					Body:       upstream,
				}
				handler.handleUpgradeResponse(logger, &streams, w, r, res)
				upstream.Close()
				streams.Wait()
			}))
			defer server.Close()
			client, err := net.DialTimeout("tcp", strings.TrimPrefix(server.URL, "http://"), time.Second)
			if err != nil {
				t.Fatal(err)
			}
			defer client.Close()
			client.SetDeadline(time.Now().Add(2 * time.Second))
			_, err = fmt.Fprintf(client, "GET /ws?requestId=%s HTTP/1.1\r\nHost: fixture\r\nConnection: Upgrade\r\nUpgrade: websocket\r\n\r\n", fixtureWsRequestID)
			if err != nil {
				t.Fatal(err)
			}
			res, err := http.ReadResponse(bufio.NewReader(client), nil)
			if err != nil {
				t.Fatal(err)
			}
			if res.StatusCode != http.StatusSwitchingProtocols {
				t.Fatalf("upgrade returned %d", res.StatusCode)
			}
			if side == "downstream" {
				client.Close()
			} else {
				upstreamPeer.Close()
			}
			select {
			case <-done:
			case <-time.After(2 * time.Second):
				t.Fatal("proxy did not observe tunnel closure")
			}
			logs := observed.All()
			if len(logs) != 1 {
				t.Fatalf("recorded %d events, want exactly one", len(logs))
			}
			fields := logs[0].ContextMap()
			if fields["hop"] != "origin" || fields["side"] != side ||
				fields["operation"] != "read" || fields["result"] != "eof" {
				t.Fatalf("unexpected tunnel close: %v", fields)
			}
		})
	}
}

func TestWsCloseFirstObservedSide(t *testing.T) {
	for _, protocol := range []string{"HTTP/1.1", "HTTP/2.0"} {
		for _, side := range []string{"downstream", "upstream"} {
			t.Run(protocol+"/"+side, func(t *testing.T) {
				core, observed := observer.New(zap.InfoLevel)
				req := httptest.NewRequest("GET", "/ws?session=fixture-only&requestId="+fixtureWsRequestID, nil)
				req = req.WithContext(context.WithValue(req.Context(), caddyhttp.VarsCtxKey, map[string]any{
					"ws_close_hop": "public-edge",
				}))
				req.Proto = protocol
				req.Header.Set("Connection", "Upgrade")
				req.Header.Set("Upgrade", "websocket")
				req.Header.Set("Cookie", "session=fixture-only")
				evidence := newWsCloseEvidence(zap.New(core), req)
				if evidence == nil {
					t.Fatal("expected a traced WebSocket")
				}
				left, right := net.Pipe()
				defer left.Close()
				right.Close()
				if _, err := evidence.wrap(left, side).Read(make([]byte, 1)); err != io.EOF {
					t.Fatalf("read returned %v, want EOF", err)
				}
				evidence.record("proxy", "graceful-close", "shutdown-or-reload")
				logs := observed.All()
				if len(logs) != 1 {
					t.Fatalf("recorded %d events, want exactly one", len(logs))
				}
				fields := logs[0].ContextMap()
				if len(fields) != 7 || fields["ws_request_id"] != fixtureWsRequestID ||
					fields["side"] != side || fields["hop"] != "public-edge" ||
					fields["operation"] != "read" || fields["result"] != "eof" ||
					fields["http_protocol"] != protocol {
					t.Fatalf("unexpected evidence fields: %v", fields)
				}
			})
		}
	}
}

func TestWsCloseRejectsUntrackedRequests(t *testing.T) {
	for _, path := range []string{"/ws?requestId=invalid", "/other?requestId=" + fixtureWsRequestID} {
		req := httptest.NewRequest("GET", path, nil)
		req = req.WithContext(context.WithValue(req.Context(), caddyhttp.VarsCtxKey, map[string]any{
			"ws_close_hop": "origin",
		}))
		req.Header.Set("Connection", "Upgrade")
		req.Header.Set("Upgrade", "websocket")
		if newWsCloseEvidence(zap.NewNop(), req) != nil {
			t.Fatalf("unexpectedly traced %s", path)
		}
	}
	if got := wsCloseResult(syscall.ECONNRESET); got != "reset" {
		t.Fatalf("reset classified as %s", got)
	}
}
