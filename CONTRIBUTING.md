# Contributing to Unified Skills

We welcome contributions! Whether you want to add a new skill or support a new AI IDE platform, here's how to get started.

## Development Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/unified-skills.git
    cd unified-skills
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    npm install --cache ./tmp-npm-cache # If you hit permission issues
    ```

3.  **Build the project:**
    ```bash
    npm run build
    ```

4.  **Run tests:**
    ```bash
    npm test
    ```

## Adding a New Skill

Skills are located in the `skills/` directory. Each skill is self-contained in its own folder.

1.  **Create a folder:** `skills/<skill-name>`
2.  **Create `skill.yaml`:**
    ```yaml
    name: "my-new-skill"
    description: "What this skill does."
    version: "1.0.0"
    triggers:
      globs: ["**/*.ts"] # Optional: Files that trigger this skill
      commands: ["/myskill"] # Optional: Slash commands
    platforms: # Optional: Restrict platforms if needed, defaults to all
      - claude
      - cursor
    ```
3.  **Create `instructions.md`:**
    This contains the actual system prompt/instructions for the AI.
    ```markdown
    # My New Skill
    
    You are an expert at...
    ```

4.  **Verify it:**
    ```bash
    npm run build
    node dist/cli.js compile skills/my-new-skill --out build/test
    ```

## Adding a New Platform Generator

Generators convert the unified skill definition into platform-specific configurations.

1.  **Create a generator file:** `src/compiler/<platform>.ts`
    Export a function `generate<Platform>(skill, instructions, outDir)`.
    
    ```typescript
    import fs from "node:fs/promises";
    import path from "node:path";
    import type { Skill } from "../schema/skill.js";

    export async function generateMyPlatform(
      skill: Skill,
      instructions: string,
      outDir: string
    ) {
      // 1. Format the content
      const content = `// Config for MyPlatform\n${instructions}`;
      
      // 2. Write the file
      await fs.writeFile(path.join(outDir, "config.json"), content);
    }
    ```

2.  **Register the generator:**
    Update `src/compiler/index.ts`:
    *   Import your generator.
    *   Add a case to the `compileSkill` switch statement.

3.  **Update Schema:**
    Update `src/schema/skill.ts` and `src/schema/skill.schema.json` to include the new platform enum.

## Style Guide

*   Use **TypeScript** for all source code.
*   Use **Biome** for linting/formatting (`npm run lint`).
*   Follow **Conventional Commits** for commit messages.
