# Vibe Coding

**Vibe Coding** is a software development paradigm where the developer focuses on setting design intent, reviewing output, and steering the architecture, while AI-assisted tools and agents handle the actual writing, refactoring, and debugging of source code. Rather than writing code line-by-line, the developer "vibe codes" by guiding the AI through instructions, standards, and iteration.

## The Vibe Coder Mindset
The core mindset shift is moving from a *producer of code* to an *editor, orchestrator, and architect*. The vibe coder focuses on establishing standards early, validating outcomes, and maintaining high-level structural integrity, letting the AI take care of the implementation details.

## Vibe Coding Workflow & Best Practices

1. **Plan before you Code**: Define the MVP and distinct development phases. Establish the steps before prompting, and use mockups or code examples to illustrate the design intent to the AI. (For example, explain the goals and ask the AI to write a plan document before writing any code.)
2. **[[Backend Prerequisites#Git and Terminal Usage|Version Control]]**: Start each new feature on a clean Git slate. Commit code frequently (after every successful task) to create safe checkpoints.
3. **[[Prompt Engineering#Vibe Coding Prompting Best Practices|Prompting Best Practices]]**: Provide specific instructions, address one task at a time, implement negative constraints (what *not* to do), and keep context documents up to date.
4. **[[Agent Memory#Context Management in Vibe Coding|Context Management]]**: Clear context regularly and start fresh chats when starting new tasks or if the AI gets stuck for more than 3 prompts to avoid token bloat and confusion.
5. **[[Debugging and Monitoring#Vibe Coding Debugging Workflow|Debugging]]**: Prompt the error and ask the AI to explain the root cause in simple terms instead of blindly accepting fixes.
6. **[[Evaluation and Testing#Vibe Coding Testing Best Practices|Testing]]**: Force the AI to write tests by default to combat "implementation-first" code. Leverage Test-Driven Development (TDD).
7. **[[Security and Ethics#Vibe Coding Security Guidelines|Security]]**: Never hardcode secrets. Ensure credentials are stored in environment variables, and run explicit security audits.

## Example Projects
- **[[Motivational Quotes App]]**: A simple project built to practice AI-assisted development and frontend workflow, demonstrating prompt iteration and AI-driven UI design.

---
*Related: [[AI Agents]], [[AI Assisted Coding Tools]], [[Motivational Quotes App]]*
