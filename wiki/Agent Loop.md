# Agent Loop

The **Agent Loop** is the continuous operational cycle that gives an AI agent its autonomy. Rather than running a single inference, the agent dynamically loops through stages to solve complex problems.

```mermaid
graph TD
    A[Perception / User Input] --> B[Reason & Plan]
    B --> C[Acting / Tool Invocation]
    C --> D[Observation & Reflection]
    D --> B
```

## The Four Stages of the Agent Loop

1. **Perception / User Input**:
   - The agent receives input from the environment, which could be a user prompt, a system trigger, or API data.
2. **Reason & Plan**:
   - The model analyzes the input, references its history or memory, and determines the next step. It generates a plan, breaks down the goal into sub-tasks, and decides which tool to invoke.
3. **Acting / Tool Invocation**:
   - The agent executes an action using the selected tool(s) (e.g., executing a web search, running code, or calling an API).
4. **Observation & Reflection**:
   - The agent reads the output of the tool execution (observation) and evaluates its progress against the original goal (reflection). It then loops back to planning the next step or terminates if the goal is reached.

---
*Related: [[AI Agents]], [[Tools and Actions]], [[Agent Memory]], [[Agent Architectures]]*
