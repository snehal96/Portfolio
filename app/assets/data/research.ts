export interface ResearchItem {
  slug: string
  title: string
  subtitle: string
  category: 'AI Interfaces' | 'Agent Systems' | 'AI Reliability' | 'Context Engineering'
  date: string
  readTime: string
  summary: string
  keyTakeaways: string[]
  architectureDiagram?: string
  contentHtml?: string
  markdownContent: string
}

export const researchNotes: ResearchItem[] = [
  {
    slug: 'eval-harness-for-agentic-systems',
    title: 'Building an Eval Harness for Agentic Systems',
    subtitle: 'Moving from "the prompt works" to continuous LLM behavioral testing',
    category: 'AI Reliability',
    date: '2026-07-28',
    readTime: '8 min read',
    summary: 'How to design deterministic evaluation suites for probabilistic AI agents. Covers multi-turn execution trace evaluations, tool selection precision scoring, and automated regression testing.',
    keyTakeaways: [
      'Vibe testing breaks at scale; agents require quantitative evaluation metrics across execution loops.',
      'Eval metrics must evaluate three distinct layers: Tool Selection Precision, Parameter Extraction Accuracy, and Task Completion Rate.',
      'Regression test suites should run automatically in CI before any prompt or model version update is merged.'
    ],
    markdownContent: `
# Building an Eval Harness for Agentic Systems

When building production AI agents, the most common trap is relying on manual testing—running a few prompts, seeing a good response, and declaring the system ready.

In deterministic software, continuous integration (CI) relies on unit and integration tests. In probabilistic AI software, we need **Evaluations (Evals)**.

## The Three Layers of Agent Evaluation

An agent is more than a text generator; it is a state machine making decisions in a loop. A robust eval harness evaluates three distinct layers:

1. **Tool Selection Precision**: Given a state and user request, did the agent invoke the correct tool?
2. **Parameter Extraction Accuracy**: Did the agent pass the exact typed arguments expected by the tool schema?
3. **Trajectory & Task Completion Rate**: Did the agent reach the goal within N loops without getting stuck in infinite loops or hallucinating invalid steps?

\`\`\`text
User Request → Agent Loop → Tool Execution → Output Verification
                   ↓             ↓                 ↓
             Tool Selection   Argument Schema   Target Metric
             Precision        Accuracy Score    Completion Rate
\`\`\`

## Code Snippet: Minimal Assertional Trajectory Evaluator

\`\`\`typescript
export interface EvalCase {
  id: string
  input: string
  expectedTools: string[]
  requiredOutputKeys: string[]
}

export async function evaluateAgentStep(agentRun: AgentExecutionRun, testCase: EvalCase) {
  const selectedTools = agentRun.steps.map(s => s.toolName)
  const toolMatch = testCase.expectedTools.every(t => selectedTools.includes(t))
  
  const outputValid = testCase.requiredOutputKeys.every(k => 
    Object.prototype.hasOwnProperty.call(agentRun.finalOutput, k)
  )

  return {
    testId: testCase.id,
    passed: toolMatch && outputValid,
    toolPrecision: toolMatch ? 1.0 : 0.0,
    latencyMs: agentRun.durationMs
  }
}
\`\`\`

## Key Takeaways

- **Evals over Vibes**: If your prompt changes, you cannot know if quality regressed without automated eval runs.
- **Track Latency & Cost Trade-offs**: Every tool call adds a network hop and token usage. Evals must monitor latency degradation.
- **Continuous Regressions**: Run your eval harness on every PR using sample execution datasets.
`
  },
  {
    slug: 'designing-streaming-ux-for-agent-workflows',
    title: 'Designing Streaming UX for Agent Workflows',
    subtitle: 'What changes when your frontend renders intermediate reasoning & tool states',
    category: 'AI Interfaces',
    date: '2026-07-15',
    readTime: '6 min read',
    summary: 'Standard chatbot streaming only handles character tokens. Agentic workflows require streaming structured execution states: tool invocations, retries, data fetching, and user interventions.',
    keyTakeaways: [
      'Token streaming is for text; state streaming is for systems.',
      'Users need visual clarity on what the agent is currently doing (Searching → Extracting → Verifying → Finalizing).',
      'Provide immediate inline mechanisms for human-in-the-loop approval when actions mutate external state.'
    ],
    markdownContent: `
# Designing Streaming UX for Agent Workflows

Most AI user interfaces treat streaming as simple text generation: receiving Server-Sent Events (SSE) and appending characters to a paragraph.

When an AI system performs **agentic workflows**—invoking APIs, parsing unstructured content, executing queries, or running evaluation steps—text streaming is insufficient.

## State Streaming Architecture

Instead of streaming raw strings, the server streams **Typed Event Packets**:

\`\`\`json
{ "type": "STEP_START", "step": "tool_calling", "tool": "search_database" }
{ "type": "TOOL_RESULT", "tool": "search_database", "status": "success", "itemsCount": 14 }
{ "type": "REASONING", "thought": "Analyzing retrieved search results for cross-reactivity..." }
{ "type": "FINAL_TOKEN", "text": "Based on the 14 ingredients analyzed..." }
\`\`\`

\`\`\`text
Client UI
  ├── Status Badge ("Searching database...")
  ├── Execution Timeline (Tool 1 ✓ → Tool 2 ⏳)
  └── Streaming Response Body
\`\`\`

## Principles of AI State Design

1. **Visibility of Thought**: Show when the model is fetching context vs. when it is generating final copy.
2. **Deterministic UI Containers**: Render tool outputs into structured UI components (e.g., interactive tables, cards, maps) rather than raw Markdown text.
3. **Interruptibility**: Allow the user to cancel or refine the agent's direction mid-flight before expensive downstream operations trigger.
`
  },
  {
    slug: 'context-engineering-and-mcp-integration',
    title: 'Context Engineering & MCP as the Integration Layer',
    subtitle: 'Structuring dynamic memory, tool schemas, and enterprise data boundaries',
    category: 'Context Engineering',
    date: '2026-06-30',
    readTime: '7 min read',
    summary: 'How Model Context Protocol (MCP) and structured context management solve the context window overflow problem, reduce hallucination, and standardise tool integration.',
    keyTakeaways: [
      'Context engineering is about what to leave OUT of the context window as much as what to include.',
      'MCP decouples tool implementation from model providers, creating a clean API protocol for agent integrations.',
      'Dynamic sliding windows and semantic retrieval preserve critical history while keeping token costs linear.'
    ],
    markdownContent: `
# Context Engineering & MCP as the Integration Layer

As context windows grow to 1M+ tokens, engineers often assume context management is no longer necessary. In practice, stuffing large amounts of uncurated data into a context window degrades reasoning precision and spikes latency.

## What is Context Engineering?

Context engineering is the systematic design of prompt structures, system instruction rules, tool schema specifications, and dynamic retrieval pipelines to optimize model accuracy per token spent.

\`\`\`text
Raw Enterprise Data → Relevance Filter → Semantic Compression → Typed Tool Schemas → Prompt Window
\`\`\`

## Why MCP (Model Context Protocol) Matters

Model Context Protocol provides a standard client-server architecture for exposing tools, resources, and prompts to LLM applications:

- **Decoupled Architecture**: Expose your database or internal API once via an MCP server.
- **Security Boundaries**: Enforce strict capability permissions before tools touch production systems.
- **Interoperability**: Standardized protocol across agents, CLI tools, and web frontends.
`
  }
]
