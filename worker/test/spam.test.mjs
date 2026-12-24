// The "crypto" spam signal: a wallet address on a ticket is an invitation to
// send money, and is refused like a link.

import { test } from "node:test";
import assert from "node:assert/strict";

import { spamCheck } from "../src/spam.js";

test("ordinary text that names a currency is not spam", () => {
  for (const ok of [
    "Hello from Berlin!",
    "Paid for lunch in Nano (XNO), it took a second.",
  ]) {
    assert.deepEqual(spamCheck(ok), { spam: false, reason: null }, ok);
  }
});

test("wallet addresses are refused as crypto", () => {
  for (const bad of [
    "send eth 0x52908400098527886E0F7030069857D2E4169EE7",
    "tips: bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq",
    "tips: nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3",
    "old style xrb_1111111111111111111111111111111111111111111111111111hifc8npp",
  ]) {
    assert.equal(spamCheck(bad).reason, "crypto", bad);
  }
});
