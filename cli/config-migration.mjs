// Kit-default model migration for an existing proxy/config.yaml. Setup never
// rewrites a config that is already there, so an installation made before the
// GLM-5.4 switch keeps advertising glm-5.3, which the start plan no longer
// offers. Only the previous template's model lines, still exactly as the kit
// wrote them (defaultModel glm-5.3, models glm-5.3 + glm-5.3-flash and nothing
// else), move to the current defaults. Any other model list is the user's
// choice and stays as it is; the file keeps its own line endings.

// A further list item after glm-5.3-flash, also behind blank or comment lines
// (YAML keeps the sequence going across them), makes the list the user's own.
const LEGACY_KIT_MODEL_LINES = /^defaultModel: glm-5\.3(\r?\n)models:\1  - glm-5\.3\1  - glm-5\.3-flash\1(?!(?:[ \t]*(?:#[^\r\n]*)?\r?\n)*[ \t]+-)/m;

/** The config text with the previous kit model defaults moved to glm-5.4; unchanged otherwise. */
export function migrateKitModelDefaults(text) {
  return text.replace(LEGACY_KIT_MODEL_LINES, (_, eol) =>
    `defaultModel: glm-5.4${eol}models:${eol}  - glm-5.4${eol}  - glm-5.3-flash${eol}`);
}
