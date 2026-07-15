# LLM Fundamentals

Understanding the core mechanics of Large Language Models (LLMs) is fundamental to building reliable agents. The LLM serves as the "brain" of the agent, making decisions, planning actions, and responding to feedback.

## Transformer Models & LLMs
The architecture underpinning modern AI agents. These models process inputs and predict tokens sequentially.

## Model Mechanisms
- **Tokenization**: Breaking down text into smaller pieces (tokens) that the model can process.
- **Context Windows**: The maximum amount of text (tokens) the model can receive and process in a single invocation.
- **Token-Based Pricing**: Pricing is based on input and output token counts.

## Generation Controls
- **Temperature**: Controls the randomness of the model's output (higher values mean more creative/random; lower values mean more deterministic).
- **Top-p (Nucleus Sampling)**: An alternative to temperature that samples from the smallest set of tokens whose cumulative probability is at least `p`.
- **Frequency & Presence Penalty**: Discourages the model from repeating words/phrases (frequency) or encourages introducing new topics (presence).
- **Stopping Criteria**: Tokens or rules that cause the model to stop generating output.
- **Max Length**: The limit on the number of generated tokens.

## Model Families & Licenses
- **Open Weight Models**: Models where weights are publicly accessible (e.g., Llama, Mistral) allowing self-hosting.
- **Closed Weight Models**: Commercial models accessible only via API (e.g., OpenAI GPT-4o, Anthropic Claude 3.5, Gemini 1.5 Pro).

## Key Core Differences
- **Streamed vs Unstreamed**: Streaming yields tokens as they are generated (vital for real-time responsiveness in agents) whereas unstreamed waits for the full generation to complete.
- **Reasoning vs Standard Models**: Reasoning models (e.g., OpenAI o1) perform internal thinking before outputting, while standard models predict output directly.
- **Fine-tuning vs Prompt Engineering**: Fine-tuning updates the actual model weights, while [[Prompt Engineering]] influences behavior through input design.
- **Embeddings & Vector Search**: Numeric representations of text semantic meaning, crucial for searching and matching content.
- **Basics of RAG (Retrieval-Augmented Generation)**: Combining retrieved external database information with LLM generation to ground responses in facts.
- **Pricing of Common Models**: Balancing latency, accuracy, and operational cost across different providers.

---
*Related: [[AI Agents]], [[Prompt Engineering]], [[Agent Memory]], [[Agent Architectures]]*
