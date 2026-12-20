import { models } from '../models.mjs';
import { glyphs } from '../glyphs.mjs';
import { ARCHITECT_URL } from '../layout.mjs';

const modelCards = models.map((m) => `
  <a class="card model-card reveal" href="/models/${m.slug}">
    ${glyphs[m.slug]}
    <span class="tag">${m.tier}</span>
    <h3>${m.name}</h3>
    <p class="muted" style="margin:0">${m.meaning} &middot; <span lang="he">${m.hebrew}</span></p>
    <p>${m.card}</p>
    <span class="more arrow">Meet ${m.name} </span>
  </a>`).join('');

export const home = {
  path: '/',
  title: '',
  description: 'Infinitum AI builds ARCHITECT, the agent harness for serious engineering, and Keter, Tiferet and Yesod, the models that power it.',
  body: `
<section class="hero">
  <div class="wrap">
    <span class="eyebrow reveal">Infinitum AI</span>
    <h1 class="reveal">Intelligence, built to build.</h1>
    <p class="lede reveal">We make ARCHITECT, the harness where AI does real engineering work, and the three models that think inside it. Every line we ship is meant to be read, checked and trusted.</p>
    <div class="actions reveal">
      <a class="btn btn-dark arrow" href="${ARCHITECT_URL}">Try ARCHITECT </a>
      <a class="btn btn-ghost" href="/models">Explore the models</a>
    </div>
  </div>
</section>

<section class="section dark">
  <div class="wrap architect">
    <div class="reveal">
      <span class="eyebrow">Our main product</span>
      <h2 style="margin:16px 0 24px">ARCHITECT</h2>
      <p class="lede">A model on its own can answer a question. A model inside a harness can finish a job. ARCHITECT gives Keter, Tiferet and Yesod a workshop: a terminal, a browser, your repository and a plan, with you holding the keys.</p>
      <p class="muted">Plan, write, run, test and review, in one place, with every step on the record.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:28px">
        <a class="btn btn-red arrow" href="/architect">See how it works </a>
        <a class="btn btn-ghost" style="color:#fff;border-color:#555" href="${ARCHITECT_URL}">Open rchtch.app</a>
      </div>
    </div>
    <div class="term reveal" aria-label="Example ARCHITECT session">
      <div class="bar"><i></i><i></i><i></i><span>:\\ARCHITECT\\ &mdash; session</span></div>
<pre><span class="d">$</span> <span class="g">architect</span> "add rate limiting to the public API"

<span class="k">keter</span>   <span class="d">plan</span>    4 steps &middot; 3 files &middot; 1 migration
<span class="k">tiferet</span> <span class="d">edit</span>    api/middleware/limit.ts
<span class="k">tiferet</span> <span class="d">edit</span>    api/routes/public.ts
<span class="k">yesod</span>   <span class="d">route</span>   tests &rarr; runner
<span class="d">         run</span>     42 passed, 0 failed
<span class="k">keter</span>   <span class="d">review</span>  burst edge case found, fixed
<span class="d">         ready</span>   diff awaiting your approval <span class="k">&#9632;</span></pre>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow reveal">The model family</span><h2 class="reveal" style="margin-top:14px">Three minds.<br>One tree.</h2></div>
      <p class="lede reveal">Our models are named for the Sefirot of the Tree of Life: the crown, the heart and the foundation. Each has its own job. In ARCHITECT, they work as one team.</p>
    </div>
    <div class="grid g3">${modelCards}</div>
  </div>
</section>

<section class="section paper">
  <div class="wrap">
    <p class="quote reveal">&ldquo;A tool that only talks is a toy. A tool that builds has to be held to the standard of a builder: show your work, test it, and own the result.&rdquo;<cite>The Infinitum AI charter</cite></p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="sec-head">
      <div><span class="eyebrow reveal">What we believe</span><h2 class="reveal" style="margin-top:14px">Built for the work that matters.</h2></div>
      <p class="lede reveal">Capability without control is a liability. We design every model and every ARCHITECT feature around four commitments.</p>
    </div>
    <div class="grid g4">
      <div class="card reveal"><span class="tag">01</span><h3>Show the work</h3><p class="muted">Plans, reasoning and diffs are visible. Nothing important happens off the record.</p></div>
      <div class="card reveal"><span class="tag">02</span><h3>Keep a human on the key</h3><p class="muted">Agents propose. People approve. Risky actions wait for a yes.</p></div>
      <div class="card reveal"><span class="tag">03</span><h3>Attack our own answers</h3><p class="muted">Red-team review is built into the loop, not bolted on after launch.</p></div>
      <div class="card reveal"><span class="tag">04</span><h3>Run where you need</h3><p class="muted">From our cloud to your own servers, the model goes where the work is.</p></div>
    </div>
  </div>
</section>

<section class="section dark">
  <div class="wrap" style="text-align:center">
    <h2 class="reveal">Start building with ARCHITECT.</h2>
    <p class="lede reveal" style="margin:20px auto 36px">Sign in with your Cumulus ID, or create one in a minute, and put Keter, Tiferet and Yesod to work.</p>
    <div class="reveal" style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a class="btn btn-red arrow" href="${ARCHITECT_URL}">Try ARCHITECT </a>
      <a class="btn btn-ghost" style="color:#fff;border-color:#555" href="/models">Compare models</a>
    </div>
  </div>
</section>`
};
