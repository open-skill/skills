import fs from "node:fs/promises";
import path from "node:path";
import type { Skill } from "../schema/skill.js";

/**
 * Kiro uses "Powers" which are directory structures with steering files.
 * This generates a basic power structure that follows the pattern from kiro-powers.
 */
export async function generateKiroPower(
  skill: Skill,
  instructions: string,
  outDir: string
) {
  // Kiro powers have a specific structure with steering.md files
  // We'll create a minimal power definition.
  
  const powerDir = path.join(outDir, skill.name);
  await fs.mkdir(powerDir, { recursive: true });
  
  // Main power definition (README-like)
  const readme = `# ${skill.name}

${skill.description}

## Keywords

${(skill.triggers?.keywords || [skill.name]).join(", ")}

## Usage

Mention the keywords above in Kiro chat to activate this power.
`;
  await fs.writeFile(path.join(powerDir, "README.md"), readme);

  // Steering file (the actual instructions)
  await fs.writeFile(path.join(powerDir, "steering.md"), instructions);
  
  console.log(`Generated Kiro power at ${powerDir}`);
}
