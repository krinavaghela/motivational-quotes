# Prompt Engineering

**Prompt Engineering** is the practice of structured input design to effectively guide LLM outputs towards desired formats, behaviors, and content goals. For AI agents, prompt engineering is critical for steering the agent loop and ensuring stable formatting of tool calls.

## Writing Good Prompts

To optimize model performance, follow these key instructions:

- **Be specific in what you want**: Provide clear instructions on what task the agent should perform.
- **Provide additional context**: Supply necessary background details, assumptions, or business logic.
- **Use relevant technical terms**: Speak the language of the domain to trigger the correct model associations.
- **Use Examples in your Prompt (Few-Shot)**: Provide input-output examples (few-shot learning) to illustrate the desired output structure and tone.
- **Iterate and Test your Prompts**: Continuously evaluate performance and refine instructions based on failures.
- **Specify Length, Format, etc.**: Dictate the exact output constraints (e.g., JSON structure, Markdown formatting, sentence limits).

## Vibe Coding Prompting Best Practices
In [[Vibe Coding]], prompting is the primary mechanism of code construction. Specific strategies include:
- **Task Isolation**: Ask for one task at a time rather than multiple distinct requests.
- **Negative Constraints**: Tell the AI what *not* to do based on previous mistakes or rules.
- **"Act As" Framing**: Assign specific roles to the AI (e.g., UX Researcher, Security Auditor) to specialize its output.
- **Pre-analysis prompting**: Tell the AI to "think", "explain", or "brainstorm" before executing complex code blocks.
- **Maintain Context Documents**: Keep context files (like `CLAUDE.md`) up to date with coding standards, commands, and patterns so the AI agent reads them in every new session.

## Practical Applications
- **[[Motivational Quotes App]]**: A practice project that demonstrates iterative prompting to refine visual design tokens, component interactions, and responsive CSS variables.

---
*Related: [[AI Agents]], [[LLM Fundamentals]], [[Vibe Coding]], [[Motivational Quotes App]]*

