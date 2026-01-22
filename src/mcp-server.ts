#!/usr/bin/env node
/**
 * MCP Server for Unified Skills
 * 
 * Exposes tools for AI Agents to discover and install skills:
 * - list_skills: List all available skills
 * - search_skills: Search skills by keyword
 * - install_skill: Install a skill into the current workspace
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import * as fs from "fs";
import * as path from "path";
import * as yaml from "yaml";

// Skill metadata interface
interface SkillMeta {
  name: string;
  description: string;
  version: string;
  platforms?: string[];
}

// Get skills directory path
const getSkillsDir = (): string => {
  // When running as MCP server, use the package's skills directory
  return path.resolve(__dirname, "..", "skills");
};

// Load skill metadata from skill.yaml
const loadSkillMeta = (skillDir: string): SkillMeta | null => {
  const yamlPath = path.join(skillDir, "skill.yaml");
  if (!fs.existsSync(yamlPath)) return null;
  
  try {
    const content = fs.readFileSync(yamlPath, "utf-8");
    return yaml.parse(content) as SkillMeta;
  } catch {
    return null;
  }
};

// List all skills
const listAllSkills = (): SkillMeta[] => {
  const skillsDir = getSkillsDir();
  if (!fs.existsSync(skillsDir)) return [];
  
  const dirs = fs.readdirSync(skillsDir, { withFileTypes: true });
  const skills: SkillMeta[] = [];
  
  for (const dir of dirs) {
    if (!dir.isDirectory()) continue;
    const meta = loadSkillMeta(path.join(skillsDir, dir.name));
    if (meta) skills.push(meta);
  }
  
  return skills;
};

// Search skills by keyword
const searchSkills = (query: string): SkillMeta[] => {
  const allSkills = listAllSkills();
  const lowerQuery = query.toLowerCase();
  
  return allSkills.filter(
    (skill) =>
      skill.name.toLowerCase().includes(lowerQuery) ||
      skill.description.toLowerCase().includes(lowerQuery)
  );
};

// Get skill content (SKILL.md or instructions.md)
const getSkillContent = (skillName: string): string | null => {
  const skillsDir = getSkillsDir();
  const skillPath = path.join(skillsDir, skillName);
  
  // Prefer SKILL.md, fallback to instructions.md
  const skillMdPath = path.join(skillPath, "SKILL.md");
  if (fs.existsSync(skillMdPath)) {
    return fs.readFileSync(skillMdPath, "utf-8");
  }
  
  const instructionsPath = path.join(skillPath, "instructions.md");
  if (fs.existsSync(instructionsPath)) {
    return fs.readFileSync(instructionsPath, "utf-8");
  }
  
  return null;
};

// Create MCP Server
const server = new McpServer({
  name: "unified-skills",
  version: "1.0.0",
});

// Tool: list_skills
server.tool(
  "list_skills",
  "List all available skills in the unified-skills repository",
  {},
  async () => {
    const skills = listAllSkills();
    const formatted = skills
      .map((s) => `- **${s.name}**: ${s.description}`)
      .join("\n");
    
    return {
      content: [
        {
          type: "text",
          text: `# Available Skills (${skills.length})\n\n${formatted}`,
        },
      ],
    };
  }
);

// Tool: search_skills
server.tool(
  "search_skills",
  "Search for skills by keyword",
  {
    query: z.string().describe("Search query to match skill name or description"),
  },
  async ({ query }) => {
    const results = searchSkills(query);
    
    if (results.length === 0) {
      return {
        content: [
          {
            type: "text",
            text: `No skills found matching "${query}".`,
          },
        ],
      };
    }
    
    const formatted = results
      .map((s) => `- **${s.name}**: ${s.description}`)
      .join("\n");
    
    return {
      content: [
        {
          type: "text",
          text: `# Search Results for "${query}" (${results.length})\n\n${formatted}`,
        },
      ],
    };
  }
);

// Tool: get_skill
server.tool(
  "get_skill",
  "Get the full content of a skill (instructions/prompts)",
  {
    name: z.string().describe("Name of the skill to retrieve"),
  },
  async ({ name }) => {
    const content = getSkillContent(name);
    
    if (!content) {
      return {
        content: [
          {
            type: "text",
            text: `Skill "${name}" not found. Use list_skills to see available skills.`,
          },
        ],
      };
    }
    
    return {
      content: [
        {
          type: "text",
          text: content,
        },
      ],
    };
  }
);

// Tool: install_skill
server.tool(
  "install_skill",
  "Get installation instructions for a skill",
  {
    name: z.string().describe("Name of the skill to install"),
    platform: z.enum(["claude", "cursor", "windsurf", "copilot", "openai"]).optional()
      .describe("Target platform (auto-detected if not specified)"),
  },
  async ({ name, platform }) => {
    const meta = loadSkillMeta(path.join(getSkillsDir(), name));
    
    if (!meta) {
      return {
        content: [
          {
            type: "text",
            text: `Skill "${name}" not found.`,
          },
        ],
      };
    }
    
    const content = getSkillContent(name);
    const targetPlatform = platform || "claude";
    
    let instructions = `# Installing "${name}"\n\n`;
    instructions += `**Platform**: ${targetPlatform}\n\n`;
    
    switch (targetPlatform) {
      case "claude":
      case "copilot":
      case "openai":
        instructions += `## Steps\n1. Create a file called \`SKILL.md\` in your project root or \`.claude/skills/\` directory.\n2. Copy the following content:\n\n\`\`\`markdown\n${content}\n\`\`\``;
        break;
      case "cursor":
        instructions += `## Steps\n1. Create \`.cursor/rules/${name}.mdc\`\n2. Copy the skill content to the file.`;
        break;
      case "windsurf":
        instructions += `## Steps\n1. Add to \`.windsurfrules\` file in your project root.`;
        break;
    }
    
    return {
      content: [
        {
          type: "text",
          text: instructions,
        },
      ],
    };
  }
);

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Unified Skills MCP Server running on stdio");
}

main().catch(console.error);
