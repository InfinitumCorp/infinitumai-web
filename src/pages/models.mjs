import { models } from '../models.mjs';
import { ARCHITECT_URL, CONTACT } from '../layout.mjs';

const ext = (label) => `${label} <span aria-hidden="true">↗︎</span><span class="visually-hidden"> (opens in a new tab)</span>`;
const mail = (subject) => `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}`;

export const modelPages = models.map((m, i) => {
  const others = models.filter((o) => o.slug !== m.slug);
  return {
    path: `/models/${m.slug}`,
    layout: 'product',
    title: `${m.name}, ${m.tier}`,
    description: `${m.name} (${m.meaning}) is the Infinitum ${m.tier.toLowerCase()} and ${m.score.toLowerCase()} in :\\ARCHITECT\\. ${m.tagline}`,
    body: `
<section class="page-heading section"><div class="section-label"><span class="eyebrow">MODEL 0${i + 1} / ${m.tier.toUpperCase()}</span><span class="eyebrow">INFINITUM AI</span></div><h1>${m.name}</h1><p>${m.tagline} ${m.card}</p><p class="product-site-link"><a class="text-link" href="${ARCHITECT_URL}" target="_blank" rel="noopener">${ext(`Use ${m.name} in rchtch.app`)}</a></p></section>
<section class="section editorial"><span class="eyebrow">OVERVIEW</span><div><span class="catalog-status">${m.meaning} · <span lang="he">${m.hebrew}</span></span><p>${m.intro}</p><p>${m.inArchitect}</p></div></section>
<section class="section aether-section"><span class="eyebrow">01 / WHAT MAKES IT DIFFERENT</span><h2>${m.line}</h2><ul class="aether-hardware">${m.pillars.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></section>
<section class="section aether-section"><span class="eyebrow">02 / BEST FOR</span><h2>Where ${m.name} leads.</h2><ol class="aether-arch">${m.best.map((b, j) => `<li><p class="eyebrow">0${j + 1}</p><h3>${b}</h3></li>`).join('')}</ol></section>
<section class="section aether-section"><span class="eyebrow">03 / AT A GLANCE</span><h2>The details.</h2><ul class="aether-hardware">${m.specs.map(([k, v]) => `<li><h3>${k}</h3><p>${v}</p></li>`).join('')}</ul></section>
<section class="section"><h2>Different needs. Connected capabilities.</h2><p>Applications for civilian and business use.</p><div class="product-use-cases"><div><h4>Civilian</h4><p>${m.civilian}</p></div><div><h4>Business</h4><p>${m.business}</p></div></div></section>
<section class="section aether-section"><span class="eyebrow">04 / THE REST OF THE FAMILY</span><h2>One Score, three models.</h2><ul class="aether-hardware">${others.map((o) => `<li><h3><a class="text-link" href="/models/${o.slug}">${o.name}</a></h3><p>${o.tier}. ${o.score}.</p></li>`).join('')}<li><h3><a class="text-link" href="/architect">:\\ARCHITECT\\</a></h3><p>The AI execution workspace where all three models work together.</p></li></ul></section>
<section class="section editorial"><span class="eyebrow">05 / GET STARTED</span><div><h2>Put ${m.name} to work.</h2><p>${m.name} runs inside :\\ARCHITECT\\. Sign in with your Cumulus ID and choose ${m.name} for any step, or talk to our team about API and on-premises access.</p><a class="text-link" href="${mail(`${m.name} inquiry`)}">Discuss ${m.name} ↗︎</a></div></section>`
  };
});
