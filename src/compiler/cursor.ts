import fs from "node:fs/promises";
import path from "node:path";
import type { Skill } from "../schema/skill.js";

export async function generateCursorRule(
  skill: Skill,
  instructions: string,
  outDir: string
) {
  const globs = skill.triggers?.globs || ["**/*"];
  
  // Cursor rules format: .mdc files with frontmatter
  const frontmatter = `---
description: ${skill.description}
globs: ${globs.join(", ")}
---`;

  const content = `${frontmatter}\n\n# ${skill.name}\n\n${instructions}`;

  const ruleFileName = `${skill.name}.mdc`;
  await fs.writeFile(path.join(outDir, ruleFileName), content);
  
  console.log(`Generated Cursor rule at ${path.join(outDir, ruleFileName)}`);
}
