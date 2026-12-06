import { expect, mock, test } from "bun:test";

import { parseWsClientMessage } from "./types";

test("distinguishes unreadable client frames from rejected frame shapes", () => {
  const report = mock();
  expect(parseWsClientMessage("{", report)).toBeNull();
  expect(report).toHaveBeenLastCalledWith(["frame"], "json");

  expect(parseWsClientMessage('{"type":"unsubscribe"}', report)).toBeNull();
  expect(report).toHaveBeenLastCalledWith(["channel"], "schema");

  expect(
    parseWsClientMessage(
      '{"type":"unsubscribe","channel":"example"}',
      report,
    ),
  ).toEqual({ type: "unsubscribe", channel: "example" });
  expect(report).toHaveBeenCalledTimes(2);
});
