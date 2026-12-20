// The three flagship Infinitum models. Named for the Sefirot: crown, balance, foundation.
// Each one owns a part of the :\ARCHITECT\ Score: Compose, Connect, Perform, Verify.
export const models = [
  {
    slug: 'keter',
    name: 'Keter',
    hebrew: 'כתר',
    meaning: 'The Crown',
    tier: 'Frontier reasoning model',
    score: 'Composes and verifies the Score',
    tagline: 'For the problems that refuse to sit still.',
    card: 'Our most capable model. Keter thinks before it acts, holds a whole project in mind, writes the Score in :\\ARCHITECT\\ and proves the result before anything is called done.',
    intro: 'Keter is the top of the tree. It is built for long-horizon engineering, hard analysis and decisions where nearly right is the same as wrong. Give it a repository, a threat model or a hundred-page brief, and it returns a plan, the work and its own critique.',
    inArchitect: 'In :\\ARCHITECT\\, Keter writes the Score: the steps, permissions, checkpoints and the definition of success. When the Performance ends, Keter checks the evidence against that definition. Done means proven.',
    pillars: [
      ['Deliberate by design', 'Keter reasons in visible, reviewable steps. You can watch it weigh options, discard the weak ones and explain why the survivor won.'],
      ['Score-grade planning', 'It turns a goal into an executable plan, assigns each step to the right instrument, and sets the checkpoints where you approve.'],
      ['Adversarial self-review', 'Before it hands work back, Keter attacks its own answer the way a red team would: edge cases, failure modes, security holes.']
    ],
    best: ['Multi-file refactors and new systems', 'Security review and threat modelling', 'Research synthesis and strategy memos', 'Long, unattended runs on Autopilot'],
    civilian: 'Take on the ambitious project: plan a full app, untangle a hard bug, or work through a dense document with a patient expert at your side.',
    business: 'Hand over the work that matters most: architecture decisions, security reviews, migrations and audits, each returned with a plan and evidence.',
    specs: [
      ['Role in :\\ARCHITECT\\', 'Compose and Verify'],
      ['Thinking', 'Extended reasoning, from quick to exhaustive'],
      ['Inputs', 'Text, code, documents and images'],
      ['Outputs', 'Text, code, structured data, tool calls'],
      ['Autonomy', 'Rehearsal, Accompaniment and Autopilot'],
      ['Where it runs', ':\\ARCHITECT\\ (rchtch.app), Infinitum cloud']
    ],
    line: 'Keter does not guess. It works the problem until the problem gives up.'
  },
  {
    slug: 'tiferet',
    name: 'Tiferet',
    hebrew: 'תפארת',
    meaning: 'Beauty, Balance',
    tier: 'Balanced workhorse model',
    score: 'Performs the Score',
    tagline: 'Frontier judgement at the speed of a conversation.',
    card: 'The heart of the family. Tiferet balances depth and speed, so it carries most of the Performance in :\\ARCHITECT\\: the code, the edits, the tool calls, the writing.',
    intro: 'In the Tree of Life, Tiferet sits at the centre and holds the others in balance. Our model does the same job. It is quick enough to pair with all day and sharp enough to trust with a production change. Most teams run Tiferet by default and call on Keter when the stakes rise.',
    inArchitect: 'In :\\ARCHITECT\\, Tiferet runs the Performance. It writes and edits code, operates apps and APIs, fills in documents and records every action with its output, so the evidence is ready when Keter verifies.',
    pillars: [
      ['The everyday engineer', 'Writes, edits and explains code across your stack with the steady hand of a senior teammate.'],
      ['Tool use that holds', 'Works through terminals, browsers, APIs and Infinitum products without losing the thread of the task.'],
      ['Clear writing', 'Briefs, documentation and replies that read like they were written by someone who knows the subject.']
    ],
    best: ['Pair programming and code review', 'Workflows with many tool calls', 'Customer-facing assistants', 'Drafting, editing and summarising'],
    civilian: 'Build what you imagine: a personal site, a small app, a cleaner inbox, with a collaborator that explains every step it takes.',
    business: 'Move from idea to internal tool: draft code, review changes, prepare documentation and coordinate approved work across your business apps.',
    specs: [
      ['Role in :\\ARCHITECT\\', 'Perform'],
      ['Thinking', 'Fast by default, with optional extended reasoning'],
      ['Inputs', 'Text, code, documents and images'],
      ['Outputs', 'Text, code, structured data, tool calls'],
      ['Autonomy', 'Rehearsal, Accompaniment and Autopilot'],
      ['Where it runs', ':\\ARCHITECT\\ (rchtch.app), Infinitum cloud']
    ],
    line: 'Tiferet is the model you forget is a model, because it simply keeps up.'
  },
  {
    slug: 'yesod',
    name: 'Yesod',
    hebrew: 'יסוד',
    meaning: 'The Foundation',
    tier: 'Fast, compact model',
    score: 'Connects the instruments',
    tagline: 'Instant answers. Runs where you are.',
    card: 'Small, fast and frugal. Yesod chooses the instruments, routes every step, completes your line as you type, and is light enough to run on your own hardware.',
    intro: 'Every structure rests on its foundation. Yesod is the model underneath everything else. It completes code before you finish typing, sorts and routes requests, and works through millions of records without slowing down. It is compact enough to run on a laptop or a private server with no outside connection.',
    inArchitect: 'In :\\ARCHITECT\\, Yesod connects the instruments. It picks the right app, API or Infinitum product for each step, routes work to Tiferet or Keter, and handles the quick, high-volume calls that keep a Performance moving.',
    pillars: [
      ['Speed you can feel', 'Built for low latency, so completions and quick answers arrive while you are still thinking.'],
      ['Private by placement', 'Runs on your own servers or on #THRONE hardware, for work that should never leave the building.'],
      ['Built for volume', 'Classification, extraction and routing at a cost that makes sense across millions of calls.']
    ],
    best: ['Inline completion in :\\ARCHITECT\\', 'Routing steps between models and tools', 'Extraction, tagging and classification', 'Offline and on-premises runs'],
    civilian: 'Get instant help on your own device: quick answers, smart completions and everyday tasks, without your data leaving the machine.',
    business: 'Run high-volume work at low cost: sort tickets, extract fields, route requests and keep sensitive work on your own infrastructure.',
    specs: [
      ['Role in :\\ARCHITECT\\', 'Connect'],
      ['Thinking', 'Fast responses, tuned for short tasks'],
      ['Inputs', 'Text and code'],
      ['Outputs', 'Text, code, structured data, tool calls'],
      ['Autonomy', 'Accompaniment and Autopilot'],
      ['Where it runs', ':\\ARCHITECT\\, Infinitum cloud, on-premises on #THRONE']
    ],
    line: 'Yesod is the part nobody sees, and the reason everything above it stands.'
  }
];
