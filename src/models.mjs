// The three flagship Infinitum models. Named for the Sefirot: crown, balance, foundation.
export const models = [
  {
    slug: 'keter',
    name: 'Keter',
    hebrew: 'כתר',
    meaning: 'The Crown',
    tier: 'Frontier reasoning',
    tagline: 'For the problems that refuse to sit still.',
    card: 'Our most capable model. Keter thinks before it speaks, holds an entire codebase in mind, and plans work that runs for hours inside ARCHITECT.',
    intro: 'Keter is the top of the tree. It is built for long-horizon engineering, hard analysis and decisions where being nearly right is the same as being wrong. Give it a repository, a threat model or a hundred-page brief, and it comes back with a plan, the work and its own critique.',
    pillars: [
      ['Deliberate by design', 'Keter reasons in visible, reviewable steps. You can watch it weigh options, discard the weak ones and explain why the survivor won.'],
      ['Architect-grade planning', 'It breaks a goal into milestones, assigns them to tools and sub-agents in ARCHITECT, and checks each result before moving on.'],
      ['Adversarial self-review', 'Before it hands work back, Keter attacks its own answer like a red team would: edge cases, failure modes, security holes.']
    ],
    best: ['Multi-file refactors and greenfield systems', 'Security review and threat modelling', 'Research synthesis and strategy memos', 'Agents that run unattended for long stretches'],
    specs: [
      ['Role', 'Flagship. The deepest reasoning in the family.'],
      ['Thinking', 'Extended thinking, adjustable from quick to exhaustive'],
      ['Inputs', 'Text, code, documents and images'],
      ['Outputs', 'Text, code, structured data, tool calls'],
      ['Home', 'ARCHITECT (default for planning and review)'],
      ['Access', 'ARCHITECT, plus API for approved partners']
    ],
    line: 'Keter does not guess. It works the problem until the problem gives up.'
  },
  {
    slug: 'tiferet',
    name: 'Tiferet',
    hebrew: 'תפארת',
    meaning: 'Beauty, Balance',
    tier: 'Balanced workhorse',
    tagline: 'Frontier judgement at the speed of a conversation.',
    card: 'The heart of the family. Tiferet balances depth and speed, so it is the model that does most of the daily work in ARCHITECT.',
    intro: 'In the Tree of Life, Tiferet sits at the centre, holding the others in balance. Our model does the same job. It is quick enough to pair-program with and sharp enough to trust with a production change. Most teams run Tiferet all day and call Keter when the stakes rise.',
    pillars: [
      ['The everyday engineer', 'Writes, edits and explains code across your stack with the steady hand of a senior teammate.'],
      ['Tool use that sticks', 'Calls terminals, browsers, APIs and search in ARCHITECT without losing the thread of the task.'],
      ['Clear writing', 'Briefs, documentation and replies that read like a person who knows the subject wrote them.']
    ],
    best: ['Pair programming and code review', 'Agentic workflows with many tool calls', 'Customer-facing assistants', 'Drafting, editing and summarising'],
    specs: [
      ['Role', 'Default model. Best balance of quality, speed and cost.'],
      ['Thinking', 'Fast by default, with optional extended thinking'],
      ['Inputs', 'Text, code, documents and images'],
      ['Outputs', 'Text, code, structured data, tool calls'],
      ['Home', 'ARCHITECT (default for coding and chat)'],
      ['Access', 'ARCHITECT, plus API for approved partners']
    ],
    line: 'Tiferet is the model you forget is a model, because it simply keeps up.'
  },
  {
    slug: 'yesod',
    name: 'Yesod',
    hebrew: 'יסוד',
    meaning: 'The Foundation',
    tier: 'Fast and compact',
    tagline: 'Instant answers. Runs where you are.',
    card: 'Small, fast and frugal. Yesod handles autocomplete, routing and high-volume jobs, and it is light enough to run on your own hardware.',
    intro: 'Every structure rests on its foundation. Yesod is the model underneath everything else: it completes your line before you finish typing, sorts and routes requests, and works through millions of records without blinking. It is compact enough to run on a laptop, a phone or a private server with no outside connection.',
    pillars: [
      ['Speed you can feel', 'Built for low latency, so inline completions and quick answers arrive while you are still thinking.'],
      ['Private by placement', 'Runs on-device or on your own servers, for work that should never leave the building.'],
      ['Built for volume', 'Classification, extraction and routing at a cost that makes sense across millions of calls.']
    ],
    best: ['Inline code completion in ARCHITECT', 'Routing requests to Tiferet or Keter', 'Extraction, tagging and classification', 'Offline and air-gapped deployments'],
    specs: [
      ['Role', 'Compact model for speed, volume and the edge.'],
      ['Thinking', 'Fast responses, tuned for short tasks'],
      ['Inputs', 'Text and code'],
      ['Outputs', 'Text, code, structured data, tool calls'],
      ['Home', 'ARCHITECT (completions and routing)'],
      ['Access', 'ARCHITECT, API, and on-premises licences']
    ],
    line: 'Yesod is the part nobody sees, and the reason everything above it stands.'
  }
];
