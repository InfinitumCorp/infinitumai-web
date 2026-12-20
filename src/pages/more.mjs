import { ARCHITECT_URL, CONTACT } from '../layout.mjs';

const notes = [
  ['On the crown', 'Why Keter thinks before it speaks', 'Fast answers are cheap. Correct answers are expensive. Keter spends its effort where the cost of a mistake is highest, and lets you see the spending.'],
  ['On balance', 'The model you use all day', 'Tiferet is tuned for the long middle of the working day: thousands of small, careful decisions that add up to software you can ship.'],
  ['On foundations', 'Small models, large consequences', 'Yesod routes, completes and classifies at a scale where every millisecond and every cent compounds. Small is a feature.'],
  ['On harnesses', 'Why the model is only half the product', 'A brilliant model with no tools is a consultant. Put it in ARCHITECT, with a terminal, a browser and a plan, and it becomes a colleague.']
];

export const research = {
  path: '/research',
  title: 'Research',
  description: 'How Infinitum AI builds its models and ARCHITECT: our principles and field notes.',
  body: `
<section class="hero">
  <div class="wrap">
    <span class="eyebrow reveal">Research</span>
    <h1 class="reveal">Rigour first.<br>Then speed.</h1>
    <p class="lede reveal">Our research asks one question over and over: what does it take for an AI system to be trusted with real work? The answers shape every model we train and every feature we put in ARCHITECT.</p>
  </div>
</section>
<section class="section paper">
  <div class="wrap">
    <div class="sec-head"><div><span class="eyebrow reveal">Principles</span><h2 class="reveal" style="margin-top:14px">How we build.</h2></div></div>
    <div class="grid g3">
      <div class="card reveal"><span class="tag">Evaluation</span><h3>Measure the job, not the quiz</h3><p class="muted">We test models on finished tasks in ARCHITECT: merged changes, passing builds, correct reports. Not just on puzzles.</p></div>
      <div class="card reveal"><span class="tag">Security</span><h3>Red team by default</h3><p class="muted">Infinitum began in security. Every model is attacked by our own red team before anyone else sees it.</p></div>
      <div class="card reveal"><span class="tag">Control</span><h3>Oversight in the loop</h3><p class="muted">Approval gates, audit trails and rollback are part of the system design, not an afterthought.</p></div>
    </div>
  </div>
</section>
<section class="section" id="notes">
  <div class="wrap">
    <span class="eyebrow reveal">Field notes</span>
    <h2 class="reveal" style="margin:14px 0 40px">Short essays from the lab.</h2>
    <ul class="list">
      ${notes.map(([k, h, p]) => `<li class="reveal"><span class="date">${k}</span><div><h3>${h}</h3><p class="muted" style="margin:8px 0 0">${p}</p></div><span></span></li>`).join('')}
    </ul>
  </div>
</section>`
};

export const company = {
  path: '/company',
  title: 'Company',
  description: 'Infinitum AI is the model lab of Infinitum Corporation, headquartered in Washington, DC.',
  body: `
<section class="hero">
  <div class="wrap">
    <span class="eyebrow reveal">Company</span>
    <h1 class="reveal">From security,<br>to intelligence.</h1>
    <p class="lede reveal">Infinitum AI is the model lab of Infinitum Corporation, a security and technology company founded in 2021. We learned our craft defending systems. Now we build AI that can be trusted to work on them.</p>
  </div>
</section>
<section class="section paper">
  <div class="wrap grid g3">
    <div class="card reveal"><span class="tag">Mission</span><h3>Build intelligence that builds</h3><p class="muted">AI that finishes real work, shows how it got there, and leaves people in charge of what ships.</p></div>
    <div class="card reveal"><span class="tag">Product</span><h3>ARCHITECT first</h3><p class="muted">Everything we make serves ARCHITECT, our harness for agentic engineering, and the models that run inside it.</p></div>
    <div class="card reveal"><span class="tag">Heritage</span><h3>Security in our bones</h3><p class="muted">Red-team thinking from Infinitum Corporation's security practice runs through every release.</p></div>
  </div>
</section>
<section class="section">
  <div class="wrap architect" style="align-items:start">
    <div class="reveal">
      <span class="eyebrow">Where we are</span>
      <h2 style="margin:14px 0 20px">Washington, DC</h2>
      <p class="lede">1629 K Street NW, Suite 300<br>Washington, DC 20006</p>
      <p class="muted">Headquarters in Washington, DC, with an operating location in Moscow.</p>
    </div>
    <div class="reveal">
      <span class="eyebrow">Get in touch</span>
      <h2 style="margin:14px 0 20px">Partners and press</h2>
      <p class="lede">API access, on-premises licences, partnerships and press: write to us.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
        <a class="btn btn-dark" href="mailto:${CONTACT}">${CONTACT}</a>
        <a class="btn btn-ghost arrow" href="${ARCHITECT_URL}">Try ARCHITECT </a>
      </div>
    </div>
  </div>
</section>`
};

export const notFound = {
  path: '/404',
  file: '404.html',
  title: 'Page not found',
  description: 'This page could not be found.',
  body: `
<section class="hero" style="min-height:60vh">
  <div class="wrap">
    <span class="eyebrow">404</span>
    <h1 style="margin:18px 0 24px">Off the tree.</h1>
    <p class="lede">This page does not exist. The models do, though.</p>
    <div class="actions"><a class="btn btn-dark arrow" href="/">Back home </a><a class="btn btn-ghost" href="/models">See the models</a></div>
  </div>
</section>`
};
