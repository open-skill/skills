import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { compileSkill } from "./index.js";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";

describe("Skill Compiler", () => {
  let tmpDir: string;
  let skillDir: string;
  let outDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "unified-skills-test-"));
    skillDir = path.join(tmpDir, "simple-skill");
    outDir = path.join(tmpDir, "output");
    
    await fs.mkdir(skillDir, { recursive: true });
    
    // Create a mock skill
    await fs.writeFile(
      path.join(skillDir, "skill.yaml"),
      JSON.stringify({
        name: "test-skill",
        description: "A test skill",
        version: "1.0.0",
        platforms: ["claude", "cursor"],
        triggers: {
            globs: ["*.ts"]
        }
      })
    );
    
    await fs.writeFile(
      path.join(skillDir, "instructions.md"),
      "# Test Instructions\n\nDo the thing."
    );
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
  });

  it("should generate a Claude skill (SKILL.md)", async () => {
    await compileSkill(skillDir, "claude", outDir);
    
    const skillMdPath = path.join(outDir, "SKILL.md");
    const exists = await fs.stat(skillMdPath).then(() => true).catch(() => false);
    expect(exists).toBe(true);
    
    const content = await fs.readFile(skillMdPath, "utf-8");
    expect(content).toContain("name: test-skill");
    expect(content).toContain("# Test Instructions");
  });

  it("should generate a Cursor rule (.mdc)", async () => {
    await compileSkill(skillDir, "cursor", outDir);
    
    const mdcPath = path.join(outDir, "test-skill.mdc");
    const exists = await fs.stat(mdcPath).then(() => true).catch(() => false);
    expect(exists).toBe(true);
    
    const content = await fs.readFile(mdcPath, "utf-8");
    expect(content).toContain("globs: *.ts");
    expect(content).toContain("# test-skill");
  });
});
