# Model Context Protocol (MCP)

The **Model Context Protocol (MCP)** is an open standard designed to simplify and unify how LLM clients connect to data sources, tools, and servers. Instead of writing custom integration glue-code for every tool, MCP provides a consistent protocol.

## Core Components
- **MCP Clients**: Applications (like IDEs or agent orchestrators) that consume resources and invoke tools exposed by servers.
- **MCP Hosts**: The environment orchestrating the client and servers.
- **MCP Servers**: Light-weight programs that expose tools, resources, and prompt templates to clients via the protocol.

## Creating MCP Servers
- Building custom servers using Python or TypeScript SDKs to expose custom backend actions, internal databases, or file readers to any compatible LLM agent.

## Deployment Modes
- **Local Desktop**: Running MCP servers directly on a user's machine (e.g., local database access, file systems).
- **Remote / Cloud**: Running MCP servers as remote web services behind authentication (e.g., cloud enterprise integrations, central tool registries).

---
*Related: [[AI Agents]], [[Tools and Actions]]*
