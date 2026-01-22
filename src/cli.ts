#!/usr/bin/env node
import { Command } from "commander";
import { compileSkill } from "./compiler/index.js";

const program = new Command();

program
  .name("gen-skills")
  .description("Unified Skills Generator for AI IDEs")
  .version("0.1.0");

program
  .command("compile")
  .description("Compile a skill to target platform format")
  .argument("<skill-path>", "Path to the skill directory")
  .option("-t, --target <platform>", "Target platform (claude, cursor, etc.)")
  .option("-o, --out <path>", "Output directory")
  .action(async (skillPath, options) => {
    try {
      console.log(`Compiling skill from ${skillPath}...`);
      await compileSkill(skillPath, options.target, options.out);
      console.log("Compilation complete!");
    } catch (error) {
      console.error("Error compiling skill:", error);
      process.exit(1);
    }
  });

program
  .command("install")
  .description("Install a skill into the current workspace (auto-detects IDE)")
  .argument("<skill-name>", "Name of the skill to install")
  .action(async (skillName) => {
    try {
      console.log(`Installing skill '${skillName}'...`);
      const { installSkill } = await import("./compiler/installer.js");
      await installSkill(skillName, process.cwd());
      console.log("Installation complete!");
    } catch (error) {
      console.error("Error installing skill:", error);
      process.exit(1);
    }
  });

program
  .command("list")
  .description("List all available skills")
  .action(async () => {
    try {
      const { listSkills } = await import("./compiler/installer.js");
      const skills = await listSkills();
      console.log("Available skills:");
      for (const s of skills) {
        console.log(`  - ${s}`);
      }
    } catch (error) {
      console.error("Error listing skills:", error);
      process.exit(1);
    }
  });

program.parse();
