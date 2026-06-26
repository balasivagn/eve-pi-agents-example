import { defineEval } from "eve/evals";

export default defineEval({
  description: "Answers through the PI runner adapter.",
  async test(t) {
    const turn = await t.send("Say 'runner ready' and nothing else.");

    turn.expectOk();
    t.didNotFail();
    t.completed();
  },
});
