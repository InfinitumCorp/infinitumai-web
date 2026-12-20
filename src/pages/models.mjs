import { models } from '../models.mjs';
import { glyphs } from '../glyphs.mjs';
import { ARCHITECT_URL } from '../layout.mjs';

const rows = ['Role', 'Thinking', 'Inputs', 'Home', 'Access'];

export const modelsIndex = {
  path: '/models',
  title: 'Models',
  description: 'Keter, Tiferet and Yesod: the three flagship Infinitum AI models, named for the crown, the heart and the foundation of the Tree of Life.',
  body: `
<section class="hero">
  <div class="wrap">
    <span class="eyebrow reveal">Models</span>
    <h1 class="reveal">Crown. Heart.<br>Foundation.</h1>
    <p class="lede reveal">Three models, each shaped for a different kind of work. Keter thinks deepest, Tiferet keeps pace, Yesod moves fastest. Together they power ARCHITECT.</p>
  </div>
</section>
<section class="section paper" style="padding-top:80px">
  <div class="wrap">
    <div class="grid g3">
      ${models.map((m) => `
      <a class="card model-card reveal" href="/models/${m.slug}">
        ${glyphs[m.slug]}
        <span class="tag">${m.tier}</span>
        <h3>${m.name}</h3>
        <p class="serif" style="font-size:22px;line-height:1.3;margin:0">${m.tagline}</p>
        <p class="muted">${m.card}</p>
        <span class="more arrow">Read more </span>
      </a>`).join('')}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <span class="eyebrow reveal">Compare</span>
    <h2 class="reveal" style="margin:14px 0 40px">Which model for which job?</h2>
    <div class="reveal" style="overflow-x:auto">
    <table class="specs compare">
      <thead><tr><th></th>${models.map((m) => `<th>${m.name}</th>`).join('')}</tr></thead>
      <tbody>
        <tr><th>Best for</th>${models.map((m) => `<td>${m.best.slice(0, 2).join('<br>')}</td>`).join('')}</tr>
        ${rows.map((r) => `<tr><th>${r}</th>${models.map((m) => `<td>${(m.specs.find((s) => s[0] === r) || ['', ''])[1]}</td>`).join('')}</tr>`).join('')}
      </tbody>
    </table>
    </div>
    <div class="reveal" style="margin-top:48px"><a class="btn btn-dark arrow" href="${ARCHITECT_URL}">Use them in ARCHITECT </a></div>
  </div>
</section>`
};

export const modelPages = models.map((m, i) => {
  const others = models.filter((o) => o.slug !== m.slug);
  return {
    path: `/models/${m.slug}`,
    title: `${m.name}, ${m.tier}`,
    description: `${m.name} (${m.meaning}) is the Infinitum AI ${m.tier.toLowerCase()} model. ${m.tagline}`,
    body: `
<section class="model-hero">
  <div class="wrap row">
    <div>
      <span class="pill reveal">Model 0${i + 1} &middot; ${m.tier}</span>
      <h1 class="reveal" style="margin:22px 0 10px">${m.name}</h1>
      <p class="muted reveal" style="font-family:var(--mono);font-size:14px;letter-spacing:.06em">${m.meaning.toUpperCase()} &middot; <span lang="he">${m.hebrew}</span></p>
      <p class="serif reveal" style="font-size:clamp(26px,3vw,36px);line-height:1.2;margin:28px 0">${m.tagline}</p>
      <p class="lede reveal">${m.intro}</p>
      <div class="actions reveal" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:32px">
        <a class="btn btn-dark arrow" href="${ARCHITECT_URL}">Use ${m.name} in ARCHITECT </a>
        <a class="btn btn-ghost" href="/models">Compare models</a>
      </div>
    </div>
    <div class="reveal">${glyphs[m.slug]}</div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="grid g3">
      ${m.pillars.map(([h, p]) => `<div class="card reveal"><h3>${h}</h3><p class="muted">${p}</p></div>`).join('')}
    </div>
  </div>
</section>
<section class="section paper">
  <div class="wrap architect" style="align-items:start">
    <div class="reveal">
      <span class="eyebrow">Best for</span>
      <ul class="list" style="margin-top:20px">${m.best.map((b) => `<li style="grid-template-columns:1fr"><h3>${b}</h3></li>`).join('')}</ul>
    </div>
    <div class="reveal">
      <span class="eyebrow">At a glance</span>
      <table class="specs" style="margin-top:20px"><tbody>${m.specs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
    </div>
  </div>
</section>
<section class="section dark">
  <div class="wrap"><p class="quote reveal" style="color:#f3f2ee">${m.line}</p></div>
</section>
<section class="section">
  <div class="wrap">
    <span class="eyebrow reveal">The rest of the family</span>
    <div class="grid g2" style="margin-top:28px">
      ${others.map((o) => `<a class="card reveal" href="/models/${o.slug}">${glyphs[o.slug].replace('class="glyph"', 'class="glyph" width="48" height="48"')}<span class="tag">${o.tier}</span><h3>${o.name}</h3><p class="muted">${o.card}</p><span class="more arrow">Meet ${o.name} </span></a>`).join('')}
    </div>
  </div>
</section>`
  };
});
