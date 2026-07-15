# Building Agents

There are multiple strategies to build AI agents, ranging from custom low-level loops to high-level orchestrator frameworks.

## Manual (From Scratch)
Building the agent loop manually provides maximum control, flexibility, and transparency.
- **Direct LLM API Calls**: Interacting with provider endpoints directly.
- **Implementing the Agent Loop**: Writing code to loop through perception, reasoning, tool execution, and reflection.
- **Parsing Model Output**: Implementing robust parsing (e.g., regex, JSON parsers) for model-generated tool calls.
- **Error & Rate-limit Handling**: Retrying failed calls, catching exceptions, and respecting API rate limits.

## LLM Native "Function Calling"
Most state-of-the-art model providers offer native support for tool usage:
- **OpenAI Functions Calling / Assistant API**
- **Gemini Function Calling**
- **Anthropic Tool Use**

These APIs allow developers to pass structured tool schemas alongside the prompt, prompting the model to output structured JSON tool invocations directly.

## Building Using Frameworks
To accelerate development, developers can adopt existing libraries and orchestration frameworks:
- **LangChain & LangGraph**: Highly modular ecosystems for chaining LLM calls.
- **LlamaIndex**: Excellent framework for indexing, storing, and feeding data to agents.
- **Haystack**: Orchestration engine for pipelines and search agents.
- **AutoGen**: Framework focused on multi-agent collaboration.
- **CrewAI**: Role-based, pragmatic multi-agent orchestration.
- **Smol Agents / Smol Depot**: Lightweight, code-focused agent frameworks.

---
*Related: [[AI Agents]], [[Tools and Actions]], [[Agent Architectures]]*
