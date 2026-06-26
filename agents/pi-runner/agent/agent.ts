import { defineAgent } from "eve";
import { piRunner } from "@balasivagn/eve-pi";

export default defineAgent({
  runner: piRunner({
    model: process.env.PI_MODEL ?? "gpt-5.3-codex-spark",
    provider: process.env.PI_PROVIDER ?? "openai-codex",
  }),
});
