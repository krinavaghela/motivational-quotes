# Tools and Actions

Agents interact with the real world using **Tools**. Tools are functions, APIs, or scripts that the agent can choose to execute during its loop to fetch information or perform side-effects.

## Tool Definition
To enable an LLM to use a tool, it must be defined with:
- **Name and Description**: Clear, natural-language explanations of what the tool does and when the model should use it.
- **Input / Output Schema**: Strict structured definitions (typically JSON Schema) of parameter types, formats, and returning values.
- **Error Handling**: Strategies for communicating failure codes and messages back to the LLM so it can recover.
- **Usage Examples**: Exemplary workflows showing how the LLM should invoke the tool.

## Examples of Tools
- **Web Search**: Querying search engines for real-time information.
- **Code Execution / REPL**: Running sandboxed code (Python, JavaScript, Bash) to solve calculations or process files.
- **Database Queries**: Fetching or updating structured database records (SQL, NoSQL).
- **API Requests**: Integrating with external SaaS products and web services.
- **Email / Slack / SMS**: Sending communications to users or other systems.
- **File System Access**: Reading, writing, and editing files on disk.

## Model Context Protocol (MCP)
An open standard developed to standardize how applications connect to data sources and tools.
Learn more: **[[Model Context Protocol (MCP)]]**

---
*Related: [[AI Agents]], [[Agent Loop]], [[Model Context Protocol (MCP)]]*
