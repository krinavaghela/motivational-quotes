# AI Agents

An **AI Agent** is an autonomous entity that perceives its environment through input, makes decisions or plans using a foundation model (typically a Large Language Model), and acts on the environment using tools.

This wiki is a structured roadmap detailing the components and techniques required to understand, build, evaluate, and secure AI agents.

## Roadmap Overview

Here is the high-level outline of the concepts required for building AI agents:

1. **[[Backend Prerequisites]]**: The foundational engineering skills (Backend Development, Git, REST APIs).
2. **[[LLM Fundamentals]]**: The core model mechanics, generation controls, weight types, and basic architectures like RAG.
3. **[[Agent Loop]]**: The continuous cycle of Perception, Reason/Plan, Act, and Observe.
4. **[[Prompt Engineering]]**: Standard techniques and guidelines for writing effective prompts to steer models.
5. **[[Tools and Actions]]**: How agents interface with external systems (APIs, web search, database queries).
6. **[[Model Context Protocol (MCP)]]**: An emerging open standard for connecting clients to data sources and tools.
7. **[[Agent Memory]]**: Storing and maintaining short-term (in-context) and long-term (vector/SQL DB) context.
8. **[[Agent Architectures]]**: Architectural patterns like ReAct, Chain of Thought, Planner-Executor, DAG, and Tree-of-Thought.
9. **[[Building Agents]]**: Coding workflows from scratch, utilizing native function calling, or adopting orchestrator frameworks (LangChain, LlamaIndex, CrewAI, AutoGen).
10. **[[Evaluation and Testing]]**: Defining metrics, testing tool execution, evaluating full agent flows, and using human-in-the-loop steps.
11. **[[Debugging and Monitoring]]**: Setting up observability, tracing, and logging.
12. **[[Security and Ethics]]**: Guarding against prompt injection, sandboxing code execution, red-teaming, and preventing bias/toxicity.
13. **[[Vibe Coding]]**: Software development via intent setting, code-generation agents, and iterative review.
14. **[[AI Assisted Coding Tools]]**: IDEs and CLIs (like Claude Code, Cursor) that execute Vibe Coding.

## Source Reference
- Visual Roadmap: `[[AI Agents Roadmap.md.md]]`
