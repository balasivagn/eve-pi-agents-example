import { defineAgent } from "eve";
import { builtinModels, getBuiltinModel } from "@earendil-works/pi-ai/providers/all";
import { piModel } from "@balasivagn/eve-pi";

const models = builtinModels();
const provider = process.env.PI_PROVIDER ?? "openai-codex";
const modelId = process.env.PI_MODEL ?? "gpt-5.3-codex-spark";

export default defineAgent({
  model: piModel({
    models,
    model: getBuiltinModel(provider as never, modelId as never),
  }),
});
