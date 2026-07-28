export interface Idea {
  slug: string;
  title: string;
  category: string;
  emoji?: string;
  createdAt: string;
  summary: string;
  articulation: {
    hook: string;
    problem: string;
    concept: string;
    experiments: string[];
    wildOutcome: string;
  };
  relatedLinks?: { label: string; url: string }[];
}

export const IDEAS: Idea[] = [
  {
    slug: "ambient-data-agents",
    title: "Ambient Data Agents",
    category: "Agentic AI",
    emoji: "🌐",
    createdAt: "2026-07-25",
    summary:
      "Tiny AI agents that live inside your data pipelines and reason about schema drift, anomalies, and lineage without human prompting.",
    articulation: {
      hook:
        "What if your data infrastructure didn't just move bytes around, but quietly understood what those bytes meant?",
      problem:
        "Modern data stacks are passive. Pipelines break silently, schemas evolve without documentation, and anomalies surface only after dashboards turn red. Engineers spend most of their time detective-tracing lineage instead of building.",
      concept:
        "Ambient Data Agents are lightweight, autonomous observers embedded inside ETL jobs, warehouses, and streaming topics. They don't replace your existing stack; they haunt it. Each agent holds a tiny world model of the dataset it watches—column semantics, freshness expectations, typical distributions, and downstream consumers. When something feels off, the agent reasons about whether it's a bug, a drift, or a signal, then surfaces a natural-language explanation along with a suggested fix.",
      experiments: [
        "Build a prototype agent using LangChain that reads dbt manifest files and automatically flags undocumented schema changes.",
        "Train a small anomaly model on warehouse query logs to detect when a metric's usual rhythm breaks.",
        "Create a 'data gossip protocol' where agents exchange short summaries of their datasets to infer cross-system lineage.",
      ],
      wildOutcome:
        "Eventually, the data stack becomes self-curating. Pipelines negotiate their own schemas, document themselves, and route anomalies to the human who cares—before anyone opens a dashboard.",
    },
  },
  {
    slug: "voice-first-notebook",
    title: "Voice-First Notebook",
    category: "Human-AI Interaction",
    emoji: "🎙️",
    createdAt: "2026-07-25",
    summary:
      "A Jupyter-like environment where you explore data, write code, and visualize results entirely through spoken conversation.",
    articulation: {
      hook:
        "The best ideas often arrive when your hands are busy—but your data tools still demand a keyboard.",
      problem:
        "Notebooks are powerful but visually dense. They force a loop of type, run, scroll, tweak. For exploratory analysis, this interrupts flow. Voice interfaces today are great for setting timers, but they choke on complex, structured reasoning with code.",
      concept:
        "Voice-First Notebook is a conversational data workspace. You describe what you want in plain language—'Load the sales CSV, compare Q2 vs Q3 by region, and highlight any outliers'—and the system generates cells, executes them, and narrates the results back. But it doesn't hide the code: each voice command produces an editable, versioned cell so you can audit, tweak, or fork the reasoning. The interface is multimodal by default: voice input, visual output, code substrate.",
      experiments: [
        "Prototype a speech-to-cell pipeline that converts natural language into pandas + matplotlib code using a fine-tuned code model.",
        "Design a 'clarification loop' where the notebook asks follow-up questions when intent is ambiguous.",
        "Build a read-back mode that summarizes executed cells in a human voice for async review.",
      ],
      wildOutcome:
        "Data science becomes something you can do while walking, cooking, or in a meeting. The notebook becomes a thinking partner that listens, reasons out loud, and leaves behind clean, reproducible code.",
    },
  },
  {
    slug: "dream-to-schema",
    title: "Dream-to-Schema",
    category: "Generative AI",
    emoji: "🛌",
    createdAt: "2026-07-25",
    summary:
      "Capture a half-remembered product idea from your sleep and wake up to a working database schema, migrations, and API stubs.",
    articulation: {
      hook:
        "The best schemas are dreamed up at 2 AM. The worst ones are forgotten by breakfast.",
      problem:
        "Every builder has had the experience: a vivid idea for a feature or product appears, but by morning it's reduced to a few scribbled nouns. Translating those vague concepts into tables, relationships, and constraints is tedious and error-prone, so many promising ideas never make it past the napkin.",
      concept:
        "Dream-to-Schema is an intent-to-infrastructure tool. You feed it a voice memo, a rough sketch, a chaotic brain-dump, or even a photo of a napkin. It extracts entities, relationships, cardinalities, and access patterns, then generates a production-ready schema with migrations, indexes, and starter API routes. It doesn't just produce SQL; it explains its reasoning so you can argue with it.",
      experiments: [
        "Fine-tune a vision-language model to parse hand-drawn ER diagrams and napkin sketches into normalized schemas.",
        "Build a feedback loop where the user can reject or modify inferred relationships and the schema regenerates.",
        "Integrate with Prisma or Drizzle to produce runnable migration files from a spoken description.",
      ],
      wildOutcome:
        "Product ideas become runnable prototypes overnight. The gap between 'I had a thought' and 'I have a database' collapses to the length of a good night's sleep.",
    },
  },
  {
    slug: "self-healing-dashboards",
    title: "Self-Healing Dashboards",
    category: "Machine Learning",
    emoji: "🩹",
    createdAt: "2026-07-25",
    summary:
      "Dashboards that notice when their own metrics drift or break, then rewrite their queries and alert the right people.",
    articulation: {
      hook:
        "Most dashboards die in silence. The numbers look fine, but the query behind them has been wrong for weeks.",
      problem:
        "Business dashboards are fragile artifacts. When upstream tables change, when filters silently become invalid, or when a metric's definition evolves, the dashboard usually keeps rendering—just incorrectly. By the time someone notices, decisions have already been made on bad data.",
      concept:
        "Self-Healing Dashboards treat each chart as a living contract between data and viewer. A dashboard monitors its own outputs: it learns the expected shape of each metric, detects drift, stale filters, and broken joins, and then either repairs the query automatically or escalates to the owner with a precise explanation. It keeps a changelog of metric definitions so 'why did this number change?' becomes answerable without a post-mortem.",
      experiments: [
        "Build a query-introspection layer that compares the SQL behind a chart to the current warehouse schema and flags deprecated columns.",
        "Train a lightweight model on historical metric values to detect drift and seasonally adjusted anomalies.",
        "Design a 'metric constitution' format that locks down definitions and auto-propagates changes to dependent charts.",
      ],
      wildOutcome:
        "Dashboards become trustworthy by default. They heal themselves, explain their own changes, and only bother humans when the problem truly needs judgment.",
    },
  },
];
