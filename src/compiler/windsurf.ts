import fs from "node:fs/promises";
import path from "node:path";
import type { Skill } from "../schema/skill.js";

export async function generateWindsurfRule(
  skill: Skill,
  instructions: string,
  outDir: string
) {
  // Windsurf uses a single .windsurfrules file in the root or .windsurf/ directories
  // For the generator, we will output a fragment like `<skill-name>.windsurfrules` 
  // that the user can append to their main file, or place in a supported location.
  
  const content = `# ${skill.name}
# Description: ${skill.description}

${instructions}
`;

  const fileName = `${skill.name}.windsurfrules`;
  await fs.writeFile(path.join(outDir, fileName), content);
  
  console.log(`Generated Windsurf rule at ${path.join(outDir, fileName)}`);
}
