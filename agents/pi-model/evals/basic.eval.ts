import { defineEval } from "eve/evals";

export default defineEval({
  description: "Answers through the PI model adapter.",
  async test(t) {
    const turn = await t.send("Say 'model ready' and nothing else.");

    turn.expectOk();
    t.didNotFail();
    t.completed();
  },
});
