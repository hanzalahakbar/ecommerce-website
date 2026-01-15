# Skill Creator

A meta-skill that helps you create new Claude Code skills interactively.

## Trigger Phrases
- `/skill-creator`
- `/create-skill`
- `/new-skill`
- "create a new skill"
- "help me make a skill"

## Instructions

When this skill is invoked, follow these steps:

### Step 1: Gather Skill Information

Use the AskUserQuestion tool to ask the following questions:

**Question 1: Skill Purpose**
Ask: "What should this skill do? Describe the main purpose and functionality."

**Question 2: Skill Name**
Ask: "What should this skill be called?" with options:
- Let user provide a short, kebab-case name (e.g., `api-generator`, `test-runner`)

**Question 3: Trigger Phrases**
Ask: "What phrases should trigger this skill? (comma-separated)"
- Suggest including a `/command` style trigger
- Suggest 2-3 natural language variations

**Question 4: Skill Category** (optional)
Ask: "What category does this skill belong to?" with options:
- Code Generation
- Testing
- Documentation
- DevOps
- Database
- API
- UI/Components
- Other

### Step 2: Generate the SKILL.md

Based on the responses, create a complete SKILL.md file with this structure:

```markdown
# [Skill Name in Title Case]

[One-line description of what the skill does]

## Trigger Phrases
- `/[skill-name]`
- [Additional trigger phrases as bullet points]

## Instructions

[Detailed step-by-step instructions for Claude to follow when executing this skill]

### Prerequisites
[Any files, dependencies, or context needed]

### Steps
1. [First action]
2. [Second action]
3. [Continue as needed...]

### Output
[What the skill produces - files created, commands run, etc.]

## Examples

### Example 1: [Scenario]
```
User: [example trigger]
Result: [what happens]
```

## Notes
- [Any important considerations]
- [Limitations or edge cases]
```

### Step 3: Create the Skill

1. Create the directory: `.claude/skills/[skill-name]/`
2. Write the SKILL.md file to that directory
3. Confirm creation and show the user how to invoke their new skill

### Step 4: Offer Refinement

Ask if the user wants to:
- Add more trigger phrases
- Modify the instructions
- Add example usages
- Test the skill immediately

## Example Interaction

```
User: /create-skill

Claude: I'll help you create a new skill! Let me ask a few questions.

[Asks about purpose]
User: I want a skill that generates React components with TypeScript and Tailwind

[Asks about name]
User: component-generator

[Asks about triggers]
User: /component, /gen-component, "generate a component", "create react component"

[Asks about category]
User: UI/Components

Claude: Creating your skill...

Created: .claude/skills/component-generator/SKILL.md

Your new skill is ready! You can invoke it with:
- /component
- /gen-component
- "generate a component"
```

## Output Location

Skills are created in: `.claude/skills/[skill-name]/SKILL.md`

## Notes

- Skill names should be kebab-case (lowercase with hyphens)
- Each skill should have at least one `/command` trigger
- Instructions should be specific and actionable
- Include examples when the skill behavior might be ambiguous
