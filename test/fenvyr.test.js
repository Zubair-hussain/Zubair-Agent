import test from "node:test";
import assert from "node:assert/strict";
import { generateReply } from "../src/engine/agent.js";

const ask = (message) => generateReply(message, { context: "fenvyr" });

test("answers about installing Fenvyr", async () => {
  const r = await ask("How do I install it?");
  assert.equal(r.intent, "fenvyr");
  assert.match(r.reply, /unpkg\.com\/fenvyr/);
});
test("says it is free", async () => assert.match((await ask("Is it free?")).reply, /MIT/));
test("unknown questions are not guessed", async () => assert.match((await ask("purple elephants")).reply, /not sure/));
test("a person can still be asked for", async () => assert.equal((await ask("talk to Zubair")).handoff, true));
