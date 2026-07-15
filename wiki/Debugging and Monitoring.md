# Debugging and Monitoring

Once an agent is deployed, continuous monitoring is critical to diagnose loops that get stuck, tool execution errors, and model drift.

## Core Observability Principles

- **Structured Logging & Tracing**: Storing detailed traces of every step in the agent loop—what prompt was sent, what response was received, which tools were invoked, and their precise inputs/outputs.

## Observability Tools

Specialized platforms for monitoring agent performance, trace inspections, and cost/latency analytics:

- **LangSmith**: Detailed run tracing, pipeline inspection, and performance evaluation.
- **Helicone**: LLM observability proxy for logging requests, costs, and latencies.
- **LangFuse**: Open-source engineering platform for tracking LLM application steps, user feedback, and prompt versions.
- **OpenTelemetry / openllmetry**: Open-source standards for instrumentation and tracing of LLM applications.

## Vibe Coding Debugging Workflow
Debugging with AI agents requires active oversight to avoid recursive bug loops:
- **Understand the Fix**: Paste the stack trace/error code, but ask the AI to explain *why* the error happened in simple terms. Do not just accept the suggested fix.
- **Log Insertion**: Instruct the AI to insert temporary, descriptive print/log statements to trace variables and identify root causes faster.
- **MCP Tool Integrations**: Use Model Context Protocol (MCP) servers (e.g., Playwright server for browser-based automation bugs) to inspect app states.

---
*Related: [[AI Agents]], [[Evaluation and Testing]], [[Security and Ethics]], [[Vibe Coding]]*

