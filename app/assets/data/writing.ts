export interface ArticleItem {
  slug: string
  title: string
  subtitle: string
  category: 'AI Interfaces' | 'AI Engineering' | 'Evals' | 'Frontend Systems' | 'Production AI'
  date: string
  readTime: string
  summary: string
  publishedOn?: string
  markdownContent: string
}

export const articles: ArticleItem[] = [
  {
    slug: 'ai-product-engineering-what-changes-when-ai-becomes-the-product',
    title: 'AI Product Engineering: What Changes When AI Becomes Part of the Core Product',
    subtitle: 'From static web apps to dynamic, probabilistic AI-native systems',
    category: 'AI Engineering',
    date: '2026-08-01',
    readTime: '9 min read',
    summary: 'Building AI features is fundamentally different from traditional full-stack development. It demands end-to-end ownership across discovery, UX state management, evals, failure recovery, and observability.',
    markdownContent: `
# AI Product Engineering: What Changes When AI Becomes Part of the Core Product

Traditional software development operates on deterministic rules: given input A and state B, the system reliably outputs C.

When probabilistic models become core to your product experience, software development shifts. You are no longer just building APIs and UI components—you are designing **systems that reason, extract, generate, act, and occasionally fail**.

## The FDE Ownership Spectrum

In an AI-native organization, the boundaries between product management, system architecture, frontend engineering, and AI model evaluation blur. Forward Deployed Engineering (FDE) bridges this gap:

\`\`\`text
Ambiguous Problem
  ↓
Product Discovery & UX Framing
  ↓
System Architecture & Tooling (MCP / APIs)
  ↓
Rapid Prototyping & Fail-Fast Testing
  ↓
Eval Suite & Guardrail Benchmark
  ↓
Production Deployment & Tracing
  ↓
User Feedback & Continuous Iteration
\`\`\`

## 1. Products over Demos
A prototype proves what is *possible* under ideal conditions. Production reveals what happens when real users supply ambiguous inputs, poor network connectivity, or unexpected edge cases.

## 2. Systems over Prompts
Relying solely on "clever prompts" is brittle. Production AI requires dynamic retrieval (RAG), structured output schema enforcement, deterministic fallback paths, and robust error handling.

## 3. Evals over Vibes
If you cannot measure whether a prompt or model update improved accuracy, you cannot iterate safely. Define explicit test cases, run automated benchmarks, and track precision metrics over time.

## 4. The Frontend is Part of the AI System
The interface is how users understand, inspect, correct, and trust probabilistic outputs. Streaming UX, intermediate state visibility, and human-in-the-loop controls are foundational to AI product engineering.
`
  },
  {
    slug: 'i-built-a-ui-where-the-ai-controls-the-workflow',
    title: 'I Built a UI Where the AI Controls the Workflow, Not Just the Text',
    subtitle: 'Moving past standard text-chat containers into Generative UI and state orchestration',
    category: 'AI Interfaces',
    date: '2026-07-20',
    readTime: '7 min read',
    summary: 'Chatbots are just the first generation of AI interfaces. Learn how to architect web frontends where an AI engine dynamically controls UI state, presents interactive decision cards, and requests user approval.',
    markdownContent: `
# I Built a UI Where the AI Controls the Workflow, Not Just the Text

For the past three years, the dominant paradigm for AI web interfaces has been the **chatbot text box**: a single text prompt on the bottom, a scrolling stream of Markdown paragraphs above it.

While text chat works well for open-ended conversation, it fails for complex, structured workflows such as data extraction, multi-step approvals, or interactive system design.

## Moving to Generative & Stateful UI

Instead of rendering static Markdown, we can allow the AI system to output **Structured Component Intent**:

\`\`\`typescript
// Server-Sent Event payload from Agent
{
  component: "IngredientSafetyCard",
  props: {
    productName: "Hydrating Facial Cleanser",
    verdict: "WARNING",
    flaggedAllergens: ["Fragrance / Parfum", "Linalool"],
    actionRequired: "User Confirmation Needed"
  }
}
\`\`\`

\`\`\`text
User Action → Agent Tool Call → State Change → Dynamic Vue/React Component Render
\`\`\`

## Key Architectural Principles

1. **Schema-Enforced Props**: Ensure model outputs strictly map to typed frontend components.
2. **Interactive Interventions**: Allow users to modify parameters directly within the rendered UI component, which updates the agent's internal state.
3. **Calm Design**: Prevent UI jumping during fast streaming updates by reserving layout space and using subtle state indicators.
`
  },
  {
    slug: 'how-to-debug-an-agent-that-makes-the-wrong-tool-call',
    title: 'How to Debug an Agent That Makes the Wrong Tool Call',
    subtitle: 'Observability, tracing, and root-cause analysis in multi-step LLM workflows',
    category: 'Production AI',
    date: '2026-07-05',
    readTime: '8 min read',
    summary: 'When a multi-step agent fails in production, standard stack traces will not help. A step-by-step diagnostic framework for inspecting context windows, tool schemas, and model hallucinations.',
    markdownContent: `
# How to Debug an Agent That Makes the Wrong Tool Call

In standard full-stack development, a failing API call yields a clear stack trace: \`NullPointerException\` on line 42, or a \`404 Not Found\` response code.

In agentic AI systems, a failure often looks like this: **The model invoked \`deleteUserRecord\` instead of \`searchUserRecord\` because the prompt context had subtle ambiguities.**

## The Diagnostic Breakdown

When an agent misbehaves, investigate in this exact sequence:

1. **Inspect the Full Un-truncated Prompt Context**: Did prior turn history include misleading context or contradictory instructions?
2. **Audit Tool JSON Schemas**: Are field descriptions vague or overlapping with another available tool?
3. **Check Temperature & System Instructions**: Is the sampling temperature too high for precision tool selection?
4. **Evaluate System Traces**: Use distributed agent tracing (OpenTelemetry / LangSmith / custom logs) to view the exact JSON payload sent to the LLM at that specific step.

\`\`\`text
User Query → [Trace Step 1: Prompt Context] → [Trace Step 2: Model Output] → [Trace Step 3: Tool Execution]
\`\`\`

## Practical Prevention Steps

- **Disambiguate Tool Names**: Use explicit, non-overlapping names (\`search_user_by_email\` vs \`search_user_by_id\`).
- **Enforce Enums**: Restrict string inputs to explicit enum values wherever possible.
- **Human-in-the-loop Guardrails**: Require explicit UI confirmation for high-stakes tool actions.
`
  }
]
