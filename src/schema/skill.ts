import { z } from "zod";

/**
 * Zod schema for validating unified skill definitions.
 */
export const SkillTriggers = z.object({
  globs: z.array(z.string()).optional().describe("File patterns that trigger this skill"),
  commands: z.array(z.string()).optional().describe("Slash commands that invoke this skill"),
  keywords: z.array(z.string()).optional().describe("Keywords in prompts that suggest this skill"),
});

export const SkillPlatform = z.enum([
  "claude",
  "copilot",
  "cursor",
  "windsurf",
  "trae",
  "kiro",
  "gemini",
  "openai",
]);

export const SkillSchema = z.object({
  name: z
    .string()
    .regex(/^[a-z][a-z0-9-]*$/, "Name must be kebab-case")
    .describe("Unique identifier for the skill"),
  description: z.string().describe("Brief description of what the skill does"),
  version: z
    .string()
    .regex(/^\d+\.\d+\.\d+$/, "Version must be semver")
    .describe("Semantic version of the skill"),
  author: z.string().optional().describe("Author name or organization"),
  license: z.string().default("MIT").describe("SPDX license identifier"),
  triggers: SkillTriggers.optional().describe("Define when the skill should be activated"),
  platforms: z
    .array(SkillPlatform)
    .default(["claude", "copilot", "cursor", "windsurf"])
    .describe("Target platforms for this skill"),
  config: z.record(z.unknown()).optional().describe("Skill-specific configuration options"),
});

export type Skill = z.infer<typeof SkillSchema>;
export type SkillPlatformType = z.infer<typeof SkillPlatform>;
