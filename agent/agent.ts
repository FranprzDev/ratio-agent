import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import { defineAgent } from "eve";

const tokenharbor = createOpenAICompatible({
  name: "tokenharbor",
  baseURL: "https://tokenharbor.ai/v1",
  apiKey: process.env.TOKENHARBOR_API_KEY,
  includeUsage: true,
});

export default defineAgent({
  model: process.env.TOKENHARBOR_API_KEY
    ? tokenharbor("deepseek-v4.1-flash:free")
    : "openai/gpt-6-luna-fast",
  reasoning: "high",
  modelContextWindowTokens: 128_000,
});
