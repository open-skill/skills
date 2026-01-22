import fs from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";
import { SkillSchema, type Skill, type SkillPlatformType } from "../schema/skill.js";
import { generateClaudeSkill } from "./claude.js";
import { generateCursorRule } from "./cursor.js";
import { generateWindsurfRule } from "./windsurf.js";
import { generateTraeAgent } from "./trae.js";
import { generateKiroPower } from "./kiro.js";
import { generateGeminiPrompt } from "./gemini.js";

export async function compileSkill(
  skillPath: string,
  target?: string,
  outDir?: string
) {
  // 1. Read and validate skill.yaml
  const yamlContent = await fs.readFile(path.join(skillPath, "skill.yaml"), "utf-8");
  const rawSkill = parse(yamlContent);
  const skill = SkillSchema.parse(rawSkill);

  // 2. Read instructions
  const instructions = await fs.readFile(path.join(skillPath, "instructions.md"), "utf-8");

  // 3. Determine targets
  const targets = target ? [target] : skill.platforms;

  // 4. Generate for each target
  for (const t of targets) {
    if (!outDir) {
        // Default output is build/<target>/<skill-name>
         outDir = path.join(process.cwd(), "build", t, skill.name);
    }
    
    await fs.mkdir(outDir, { recursive: true });

    switch (t) {
      case "claude":
      case "copilot": // Copilot uses same structure as Claude (SKILL.md) mostly
      case "openai":  // OpenAI uses Agent Skills standard
        await generateClaudeSkill(skill, instructions, skillPath, outDir);
        break;
      case "cursor":
        await generateCursorRule(skill, instructions, outDir);
        break;
      case "windsurf":
        await generateWindsurfRule(skill, instructions, outDir);
        break;
      case "trae":
        await generateTraeAgent(skill, instructions, outDir);
        break;
      case "kiro":
        await generateKiroPower(skill, instructions, outDir);
        break;
      case "gemini":
        await generateGeminiPrompt(skill, instructions, outDir);
        break;
      default:
        console.warn(`Unsupported target: ${t}`);
    }
  }
}
