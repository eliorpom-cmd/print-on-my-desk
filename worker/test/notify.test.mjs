// The owner's alerts, as they are actually worded when they leave.

import { test } from "node:test";
import assert from "node:assert/strict";

import { notifyNoPaper } from "../src/notify.js";

/** Runs `fn` with fetch captured, and returns the Discord message it sent. */
async function sent(fn) {
  const original = globalThis.fetch;
  let content = null;
  globalThis.fetch = async (_url, init) => {
    content = JSON.parse(init.body).content;
    return new Response(null, { status: 204 });
  };
  try {
    await fn({ DISCORD_WEBHOOK: "https://discord.test/hook" });
  } finally {
    globalThis.fetch = original;
  }
  return content;
}

test("the out-of-paper alert counts an empty queue in the plural", async () => {
  // The roll runs out with nothing waiting at least as often as with a
  // backlog, and "0 message is waiting" is the sentence it used to send.
  assert.match(await sent((env) => notifyNoPaper(env, 0)), /0 messages are waiting/);
  assert.match(await sent((env) => notifyNoPaper(env, 1)), /1 message is waiting/);
  assert.match(await sent((env) => notifyNoPaper(env, 7)), /7 messages are waiting/);
});
