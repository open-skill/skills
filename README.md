# Unified Skills

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**Define once, deploy everywhere.**

A unified skill definition system for AI-native IDEs. Write your skills in a standard YAML+Markdown format and compile them for any supported platform.

## Supported Platforms

| Platform | Format | Status |
|----------|--------|--------|
| Claude Code | `SKILL.md` | ✅ Supported |
| GitHub Copilot | `SKILL.md` | ✅ Supported |
| OpenAI Codex | `SKILL.md` | ✅ Supported |
| Cursor | `.mdc` rules | ✅ Supported |
| Windsurf | `.windsurfrules` | ✅ Supported |
| Trae | Agent Definitions | ✅ Supported |
| Kiro | Powers | ✅ Supported |
| Gemini Code Assist | Prompts | ✅ Supported |

## Quick Start

### Installation

```bash
npm install
npm run build
```

### Usage

**List available skills:**
```bash
node dist/cli.js list
```

**Compile a skill for a specific platform:**
```bash
node dist/cli.js compile skills/semantic-commit --target cursor --out ./build
```

**Install a skill into your project (auto-detects IDE):**
```bash
node dist/cli.js install semantic-commit
```

## One-Click Installation (agentskills.io)

Install any skill directly using the `ai-agent-skills` CLI:

```bash
# Install a specific skill
npx ai-agent-skills install open-skill/skills/semantic-commit

# Install all skills from this repo
npx ai-agent-skills install open-skill/skills
```

### Available Skills

| Skill | Description |
|-------|-------------|
| `semantic-commit` | Generates semantic commit messages |
| `clean-code` | Clean Code principles & refactoring |
| `add-doc-comments` | Auto-generate JSDoc/TSDoc comments |
| `generate-tests` | Generate comprehensive unit tests |
| `debug-helper` | Root cause analysis for bugs |
| `security-audit` | OWASP Top 10 vulnerability check |
| `optimize-performance` | Performance bottleneck analysis |
| `code-review` | Thorough code review with actionable feedback |
| `api-design` | RESTful API design with OpenAPI |
| `convert-to-typescript` | JS to TS migration with strict typing |
| `git-pr-description` | Generate PR descriptions from diffs |
| `react-best-practices` | Modern React patterns & performance |
| `sql-query-optimizer` | SQL performance analysis & indexing |
| `regex-helper` | Create, explain & debug regex |
| `error-message-writer` | UX-friendly error message generation |
| `dockerfile-generator` | Optimized Dockerfile creation |
| `readme-generator` | Comprehensive README generation |
| `tailwind-expert` | Tailwind CSS suggestions & refactoring |
| `accessibility-audit` | WCAG accessibility compliance check |
| `github-actions` | Generate CI/CD workflows |
| `naming-expert` | Suggest semantic variable/function names |

## Defining a Skill

Create a folder in `skills/` with:

1.  `skill.yaml` - Metadata
2.  `instructions.md` - The core prompt/instructions

### Example: `skills/my-skill/skill.yaml`

```yaml
name: "my-skill"
description: "A helpful skill."
version: "1.0.0"
triggers:
  globs: ["*.py"]
  commands: ["/myskill"]
platforms:
  - claude
  - cursor
  - windsurf
```

### Example: `skills/my-skill/instructions.md`

```markdown
# My Skill

You are an expert at doing the thing.

## Rules
1. Do the thing well.
2. Be helpful.
```

## Project Structure

```
unified-skills/
├── src/
│   ├── cli.ts             # CLI Entry Point
│   ├── compiler/          # Platform Generators
│   │   ├── index.ts       # Main compiler logic
│   │   ├── claude.ts      # Claude/Copilot/OpenAI generator
│   │   ├── cursor.ts      # Cursor generator
│   │   ├── windsurf.ts    # Windsurf generator
│   │   └── installer.ts   # Auto-install logic
│   └── schema/            # Zod + JSON Schema Definitions
├── skills/                # Skill definitions
│   └── semantic-commit/   # Example skill
└── package.json
```

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details on:

*   How to add a new skill
*   How to add support for a new platform
*   Development workflow

## License

MIT
