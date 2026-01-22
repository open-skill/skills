import fs from "node:fs/promises";
import path from "node:path";
import type { Skill } from "../schema/skill.js";

export async function generateClaudeSkill(
  skill: Skill,
  instructions: string,
  skillPath: string,
  outDir: string
) {
  const frontmatter = `---
name: ${skill.name}
description: ${skill.description}
license: ${skill.license}
---`;

  // Append instructions
  let content = `${frontmatter}\n\n${instructions}`;

  // TODO: Handle examples and scripts copying
  // For now, just write the SKILL.md
  await fs.writeFile(path.join(outDir, "SKILL.md"), content);
  
  // Copy LICENSE if exists, else create default
  try {
      await fs.copyFile(path.join(skillPath, "LICENSE"), path.join(outDir, "LICENSE.txt"));
  } catch {
      // Create a dummy license if none exists
      await fs.writeFile(path.join(outDir, "LICENSE.txt"), "See project root LICENSE");
  }

  console.log(`Generated Claude skill at ${outDir}`);
}
