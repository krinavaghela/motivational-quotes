# Agent Architectures

**Agent Architectures** define the structure and logic patterns that direct how an agent uses the LLM to complete its objectives.

## Common Architectures

- **RAG Agent**: Retrieval-Augmented Generation agent that fetches documents from databases before generating responses to ground answers.
- **ReAct (Reason + Act)**: A classic pattern combining reasoning trace generation (thoughts) and action invocation (tools) in an alternating loop.
- **Chain of Thought (CoT)**: Encouraging the LLM to generate step-by-step reasoning details before presenting the final answer, significantly improving logical correctness.

## Other Architecture Patterns

- **Planner-Executor**: Separating planning from execution. A planner agent devises a list of steps, and one or more executor agents execute them, reporting back.
- **DAG Agents**: Representing the execution plan as a Directed Acyclic Graph (DAG) of dependency-connected tasks.
- **Tree-of-Thought**: Exploring multiple reasoning paths simultaneously using tree structures, evaluating and backtracking where necessary.

---
*Related: [[AI Agents]], [[Agent Loop]], [[Building Agents]]*
