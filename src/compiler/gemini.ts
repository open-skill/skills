import fs from "node:fs/promises";
import path from "node:path";
import type { Skill } from "../schema/skill.js";

/**
 * Gemini Code Assist uses custom prompts that can be configured in settings.
 * This outputs a prompt file that can be used as a reference or injected.
 */
export async function generateGeminiPrompt(
  skill: Skill,
  instructions: string,
  outDir: string
) {
  // Gemini prompts are typically injected via GEMINI.md or similar context files.
  // We output a standard prompt file.
  const content = `<!-- Gemini Skill: ${skill.name} -->
<!-- Description: ${skill.description} -->

${instructions}
`;

  const fileName = `${skill.name}.gemini.md`;
  await fs.writeFile(path.join(outDir, fileName), content);
  
  console.log(`Generated Gemini prompt at ${path.join(outDir, fileName)}`);
}
