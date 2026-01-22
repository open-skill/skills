import fs from "node:fs/promises";
import path from "node:path";
import type { Skill } from "../schema/skill.js";

/**
 * Trae uses "Agent Definitions" which are primarily accessed via deep links.
 * This generator outputs a stub agent definition file that can be used for documentation
 * or future integration if Trae exposes a file-based configuration format.
 */
export async function generateTraeAgent(
  skill: Skill,
  instructions: string,
  outDir: string
) {
  // Trae agents are typically installed via deep links (s.trae.ai/a/xxx)
  // For now, we output a markdown agent definition that can be adapted.
  const content = `# Trae Agent: ${skill.name}

**Description:** ${skill.description}

## Instructions

${instructions}

---

*Note: Trae agents are typically installed via the Trae IDE. This file is for reference.*
`;

  const fileName = `${skill.name}.trae-agent.md`;
  await fs.writeFile(path.join(outDir, fileName), content);
  
  console.log(`Generated Trae agent definition at ${path.join(outDir, fileName)}`);
}
