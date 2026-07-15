# Agent Memory

Memory is critical for AI agents to maintain context over time, learn from previous steps in their execution loops, and remember user preferences across sessions.

## Types of Memory

### Short-Term Memory
- **Within Prompt**: Consists of the active context window containing recent conversations, instruction instructions, and current execution loop steps. Highly volatile and limited by context window sizes.

### Long-Term Memory
- **Vector DB / SQL / Custom**: Persistent storage databases housing older interactions, general knowledge bases, and user preferences. Retrieved as needed.

## Maintaining Memory
- **Episodic vs Semantic Memory**: 
  - *Episodic*: Recalling specific past events, agent execution traces, and conversations.
  - *Semantic*: Abstract facts, generalized knowledge, and rule-sets learned over time.
- **RAG and Vector Databases**: Indexing documents and conversation history using embeddings to query semantically.
- **User Profile Storage**: Remembering facts about the user (e.g., name, preferred coding language).
- **Summarization / Compression**: Compacting old chat history into high-level summaries when approaching context limits.
- **Forgetting / Aging Strategies**: Evicting irrelevant or stale memories to optimize context usage and recall accuracy.

## Context Management in Vibe Coding
Managing context limits is vital for developers operating in [[Vibe Coding]]:
- **Leverage Long Context**: Utilize models with expansive context windows (e.g., Gemini's 1M-2M context) when parsing entire codebases or logs.
- **Clear Context Regularly**: To prevent token bloat, reduce distractions, and save costs, clean and start fresh conversation sessions for unrelated tasks or if the AI fails/loops after 3 prompts.
- **Use Subagents**: Delegate smaller tasks to subagents (if supported by the AI tool) to preserve the main agent's context window.

---
*Related: [[AI Agents]], [[Agent Loop]], [[LLM Fundamentals]], [[Vibe Coding]]*

