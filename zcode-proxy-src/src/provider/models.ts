/**
 * Pinned model catalog for GLM coding plan — the single source of truth for
 * model metadata. routes-openai (both /v1/models shapes), the docs generator,
 * kit adapters and tests derive from here; no parallel model lists.
 *
 * Hardcoded to the exact models available on the Z.AI / Bigmodel coding-plan
 * tier. The list is kept in source so the proxy has no runtime catalog
 * dependency. Update it when new GLM models are released or specs change.
 *
 * Values are pinned to the supported client release and verified by provider
 * tests. The 128_000 maxOutputTokens value wins over the kit setup's historical
 * 131_072. `inputModalities` marks vision models; glm-5.3-flash
 *   image input was verified live through this proxy (kit image test). Absent
 *   field = text-only.
 * - efforts: for the GLM-5.3 family, the levels proven live against the
 *   start-plan gateway (wire capture of output_config.effort {low,high,max} ×
 *   budget {2048,16384,32768}). glm-5.4 is not wire-captured yet: its levels
 *   come from the ZCode 4.0.0 catalog rules (low/high/max) and its default
 *   (max) from the host model list; the budgets mirror the 5.3 capture.
 *   Other reasoning models have NO efforts field here — their accepted levels
 *   are unverified and must not be advertised.
 *
 */
import type { ModelDef } from "./types.js";

/** All models available on the GLM coding plan, pinned with verified specs. */
export const MODELS: ModelDef[] = [
  { id: "glm-4.5-air", name: "GLM 4.5 Air", contextWindow: 131_072, maxOutputTokens: 98_304, reasoning: true },
  { id: "glm-4.6", name: "GLM 4.6", contextWindow: 200_000, maxOutputTokens: 131_072, reasoning: true },
  { id: "glm-4.6v", name: "GLM 4.6V", contextWindow: 131_072, maxOutputTokens: 32_768, inputModalities: ["text", "image"] },
  { id: "glm-4.7", name: "GLM 4.7", contextWindow: 200_000, maxOutputTokens: 131_072, reasoning: true },
  { id: "glm-5", name: "GLM 5", contextWindow: 200_000, maxOutputTokens: 64_000, reasoning: true },
  { id: "glm-5-turbo", name: "GLM 5 Turbo", contextWindow: 200_000, maxOutputTokens: 64_000, reasoning: true },
  { id: "glm-5v-turbo", name: "GLM 5V Turbo", contextWindow: 200_000, maxOutputTokens: 131_072, inputModalities: ["text", "image"] },
  { id: "glm-5.1", name: "GLM 5.1", contextWindow: 200_000, maxOutputTokens: 64_000, reasoning: true },
  // glm-5.2 is absent from the 3.11.2 catalog (kept for forwarding compatibility).
  { id: "glm-5.2", name: "GLM 5.2", contextWindow: 1_000_000, maxOutputTokens: 128_000, reasoning: true },
  // glm-5.3 was dropped from the start-plan catalog in favor of glm-5.4
  // (ZCode 4.0.0 draftModelMigration targets GLM-5.4); kept for forwarding
  // compatibility with existing configs on the coding-plan tiers.
  {
    id: "glm-5.3",
    name: "GLM 5.3",
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    reasoning: true,
    efforts: ["low", "high", "max"],
  },
  // start-plan gateway serves the -flash variant (used by claimed trial plans
  // like the weekend package); advertised so client-side discovery lists it.
  // Image input verified live through this proxy (kit image smoke test).
  {
    id: "glm-5.3-flash",
    name: "GLM 5.3 Flash",
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    reasoning: true,
    inputModalities: ["text", "image"],
    efforts: ["low", "high", "max"],
  },
  // glm-5.4 is the current flagship: offered on coding plans and the start
  // plan (which no longer lists plain glm-5.3), with the same effort levels
  // and default (max) as the GLM-5.3 family. Advertised text-only on purpose:
  // the catalog's generic GLM layer would claim image input, but no image
  // test has run against glm-5.4 yet (glm-5.3-flash's was live).
  {
    id: "glm-5.4",
    name: "GLM 5.4",
    contextWindow: 1_000_000,
    maxOutputTokens: 128_000,
    reasoning: true,
    efforts: ["low", "high", "max"],
  },
];
