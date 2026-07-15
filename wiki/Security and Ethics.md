# Security and Ethics

Allowing autonomous systems to execute code, query databases, and connect to remote APIs introduces critical security risks and ethical considerations.

## Key Security Pillars

- **Prompt Injection / Jailbreaks**: Preventing users from overriding the agent's core instructions and system boundaries via untrusted inputs or tool outputs.
- **Tool Sandboxing / Permissioning**: Running agent-executed code (like bash/python scripts) in isolated, restricted environments (Docker, firewalled VM) to prevent unauthorized file access or system damage.
- **Data Privacy + PII Redaction**: Masking or filtering out Personally Identifiable Information (PII) before inputs are sent to public LLM API endpoints.
- **Bias & Toxicity Guardrails**: Restricting agent responses to ensure they do not generate offensive, biased, or harmful outputs.
- **Safety + Red Team Testing**: Simulating malicious attacks, edge cases, and unexpected loop escalations to find vulnerability cracks in the system.

## Vibe Coding Security Guidelines
When relying on AI to write and configure codebase parts, follow these security rules:
- **Never Hardcode Secrets**: Under no circumstances should the AI write raw API keys, passwords, or tokens into the codebase. Force the AI to use environment variables (`process.env`, `os.environ`) and load them from `.env` files.
- **Explicit Security Audits**: Proactively prompt the AI to run security sweeps or audits of its generated code, examining it for cross-site scripting (XSS), SQL injection, or open endpoints.

---
*Related: [[AI Agents]], [[Tools and Actions]], [[Debugging and Monitoring]], [[Vibe Coding]]*

