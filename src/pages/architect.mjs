import { ARCHITECT_URL, CUMULUS_SIGNIN } from '../layout.mjs';

const steps = [
  ['Plan', 'Keter', 'Reads the goal and the repository, then writes a step-by-step plan you can edit before anything changes.'],
  ['Build', 'Tiferet', 'Writes and edits code, runs commands in the terminal, and searches docs in the built-in VEIL browser.'],
  ['Run', 'Yesod', 'Routes tests, linters and builds, and handles the fast, high-volume calls that keep the loop moving.'],
  ['Review', 'Keter', 'Red-teams the finished change, fixes what it finds, and hands you a clean diff with a written summary.']
];

export const architect = {
  path: '/architect',
  title: 'ARCHITECT',
  description: 'ARCHITECT is the Infinitum AI agent harness: plan, build, run and review real engineering work with Keter, Tiferet and Yesod.',
  body: `
<section class="hero">
  <div class="wrap">
    <span class="eyebrow reveal">:\\ARCHITECT\\ &middot; rchtch.app</span>
    <h1 class="reveal">The harness where<br>AI does the work.</h1>
    <p class="lede reveal">ARCHITECT is our main product. It turns our models from a chat window into a working engineer: one that can read your code, run your tools, test its changes and show you every step before you ship.</p>
    <div class="actions reveal">
      <a class="btn btn-dark arrow" href="${ARCHITECT_URL}">Open ARCHITECT </a>
      <a class="btn btn-ghost" href="${CUMULUS_SIGNIN}">Create a Cumulus ID</a>
    </div>
  </div>
</section>

<section class="section paper">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow reveal">How it works</span><h2 class="reveal" style="margin-top:14px">Four moves.<br>Three models.</h2></div>
      <p class="lede reveal">Each step goes to the model best suited for it. You can change any assignment, pause at any step, and roll back any change.</p>
    </div>
    <div class="grid g4">
      ${steps.map(([s, m, d], i) => `<div class="card reveal"><span class="tag">0${i + 1} &middot; ${m}</span><h3>${s}</h3><p class="muted">${d}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow reveal">Inside the harness</span><h2 class="reveal" style="margin-top:14px">Everything a builder needs.</h2></div>
      <p class="lede reveal">ARCHITECT keeps the Infinitum look: clean, quiet and fast. The power is underneath.</p>
    </div>
    <div class="grid g3">
      <div class="card reveal"><h3>Agentic coding</h3><p class="muted">Multi-file edits, refactors and new features across your whole repository, with a diff for every change.</p></div>
      <div class="card reveal"><h3>A real terminal</h3><p class="muted">The agent runs builds, tests and scripts in a sandbox. Commands that touch anything important wait for your approval.</p></div>
      <div class="card reveal"><h3>VEIL browser built in</h3><p class="muted">Research docs, read issues and check a live page without leaving the session, with answers cited back to the source.</p></div>
      <div class="card reveal"><h3>SCALVS inside</h3><p class="muted">Bring SCALVS assistants into the same workspace, so planning, chat and code share one context.</p></div>
      <div class="card reveal"><h3>Sub-agents</h3><p class="muted">Keter can split a large job across parallel workers and merge the results, each step on the record.</p></div>
      <div class="card reveal"><h3>One sign-in</h3><p class="muted">Sign in with Cumulus ID, the same identity you use across every Infinitum product.</p></div>
    </div>
  </div>
</section>

<section class="section dark">
  <div class="wrap">
    <p class="quote reveal" style="color:#f3f2ee">Most AI tools stop at the suggestion. ARCHITECT carries the work to the finish line, then stops and asks you to look before it crosses.<cite style="color:#8a8780">Design principle no. 1</cite></p>
  </div>
</section>

<section class="section">
  <div class="wrap" style="text-align:center">
    <h2 class="reveal">Put the tree to work.</h2>
    <p class="lede reveal" style="margin:20px auto 36px">ARCHITECT runs on Keter, Tiferet and Yesod. Choose a model per task, or let ARCHITECT choose for you.</p>
    <div class="reveal" style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a class="btn btn-dark arrow" href="${ARCHITECT_URL}">Open ARCHITECT </a>
      <a class="btn btn-ghost" href="/models">Meet the models</a>
    </div>
  </div>
</section>`
};
