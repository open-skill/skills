import fs from "node:fs/promises";
import path from "node:path";
import { compileSkill } from "./index.js";

// TODO: In a real scenario, this would look up the skill path from a registry or installed package.
// For MVP, we assume running from within the repo.
const SKILLS_ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../../skills");

export async function listSkills(): Promise<string[]> {
    const entries = await fs.readdir(SKILLS_ROOT, { withFileTypes: true });
    return entries
        .filter((e) => e.isDirectory() && !e.name.startsWith("."))
        .map((e) => e.name);
}

export async function installSkill(skillName: string, targetDir: string) {
    // 1. Detect IDE
    const isCursor = await exists(path.join(targetDir, ".cursor"));
    const isWindsurf = await exists(path.join(targetDir, ".windsurfrules")) || await exists(path.join(targetDir, ".windsurf"));
    
    // Default to 'claude' (SKILL.md) if nothing else found, or maybe just prompt?
    // For "universal install", we might want to install formats for ALL detected IDEs.
    
    const targets: string[] = [];
    if (isCursor) targets.push("cursor");
    if (isWindsurf) targets.push("windsurf");
    
    // If no specific IDE detected, maybe they are using Claude Desktop or Copilot?
    // Let's output SKILL.md as a fallback/standard.
    if (targets.length === 0) {
        console.log("No specific IDE configuration found (Cursor/Windsurf). Installing generic SKILL.md...");
        targets.push("claude");
    }

    const skillPath = path.join(SKILLS_ROOT, skillName);
    
    // Verify skill exists
    try {
        await fs.access(path.join(skillPath, "skill.yaml"));
    } catch {
        throw new Error(`Skill '${skillName}' not found.`);
    }

    console.log(`Detected targets: ${targets.join(", ")}`);

    for (const target of targets) {
        let outDir = targetDir;
        
        // Adjust output directory based on target convention
        if (target === "cursor") {
             outDir = path.join(targetDir, ".cursor/rules");
        } else if (target === "windsurf") {
             outDir = targetDir; // .windsurfrules lives in root usually
             // But careful not to overwrite main file. Our generator makes <name>.windsurfrules
        } else {
             // Claude/Copilot standard: ./skills/<name>
             outDir = path.join(targetDir, ".skills", skillName);
        }

        await compileSkill(skillPath, target, outDir);
    }
}

async function exists(p: string) {
    try {
        await fs.access(p);
        return true;
    } catch {
        return false;
    }
}
