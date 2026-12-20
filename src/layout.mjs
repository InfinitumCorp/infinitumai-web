// Page shells copied from the infinitumcorporation.ai layout:
// "one" = the one-page home layout (one-page.css), "product" = the product page layout (product.css).
export const SITE = 'https://www.infinitumai.com';
export const ARCHITECT_URL = 'https://rchtch.app';
export const CUMULUS_SIGNIN = 'https://id.cumuluscloud.app';
export const CONTACT = 'info@infinitumcorporation.ai';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const TM = '<sup class="tm">™</sup>';
const marks = (html) => html.replace(/:\\ARCHITECT\\(?!<sup)/g, `:\\ARCHITECT\\${TM}`);
const logo = '<img src="/assets/brand/horizontal-white-bg.png" width="188" height="28" alt="Infinitum AI"><sup class="logo-mark">®</sup>';
const ext = (label) => `${label} <span aria-hidden="true">↗︎</span><span class="visually-hidden"> (opens in a new tab)</span>`;

const navItems = [
  ['/#architect', ':\\ARCHITECT\\'],
  ['/#models', 'Models'],
  ['/#compare', 'Compare'],
  ['/#principles', 'Principles'],
  [CUMULUS_SIGNIN, 'Sign in with Cumulus ID']
];
const nav = navItems.map(([h, l]) => `<a href="${h}">${l}</a>`).join('');

function head({ path, title, description }, css) {
  const full = title ? `${title} | Infinitum AI` : 'Infinitum AI | The models behind :\\ARCHITECT\\';
  const url = `${SITE}${path === '/' ? '' : path}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Infinitum AI">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/brand/apple-touch-icon.png">
<meta name="theme-color" content="#ffffff">
<meta name="amplitude-key" content="${esc(process.env.AMPLITUDE_API_KEY || '')}">
<link rel="icon" href="/assets/brand/icon-white-bg.png">
<link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/${css}">
<link rel="stylesheet" href="/assets/additions.css">
<script src="/assets/vendor/amplitude-2.49.2.min.js" defer></script>
<script src="/assets/analytics.js" defer></script>
<script src="/assets/site.js" defer></script>
</head>
<body id="top">
<a class="skip-link" href="#main">Skip to content</a>`;
}

export function onePage(page) {
  return `${head(page, 'one-page.css')}
<header class="one-header"><a href="/" aria-label="Infinitum AI home">${logo}</a><nav aria-label="Main navigation">${marks(nav)}</nav><a class="one-contact" href="${ARCHITECT_URL}">Try :\\ARCHITECT\\</a></header>
<main id="main">
${marks(page.body)}
</main>
<footer class="one-footer"><a href="#top" aria-label="Back to top">${logo}</a><div><a href="/architect">${marks(':\\ARCHITECT\\')}</a><a href="/models/keter">Keter</a><a href="/models/tiferet">Tiferet</a><a href="/models/yesod">Yesod</a><a href="${CUMULUS_SIGNIN}">Cumulus ID</a><a href="https://infinitumcorporation.ai/" target="_blank" rel="noopener">${ext('Infinitum Corporation')}</a><a href="https://github.com/InfinitumCorp" target="_blank" rel="noopener">${ext('GitHub')}</a></div><span>The model lab of Infinitum Corporation.</span><span class="footer-security">Built with the same security engineering as every Infinitum product.</span><span>© ${new Date().getFullYear()} Infinitum Corporation</span><span class="legal-links"><a href="https://infinitumcorporation.ai/privacy-policy">Privacy</a><a href="https://infinitumcorporation.ai/terms-of-use">Terms</a><a href="mailto:${CONTACT}">${CONTACT}</a></span></footer>
</body>
</html>
`;
}

export function productPage(page) {
  return `${head(page, 'product.css')}
<header class="site-header"><a class="brand" href="/" aria-label="Infinitum AI home">${logo}</a><nav class="top-navigation" aria-label="Main navigation">${marks(nav)}</nav><a class="contact-button" href="${ARCHITECT_URL}">${marks('Try :\\ARCHITECT\\')} <span aria-hidden="true">↗︎</span></a></header>
<main id="main"><div class="page-transition">
${marks(page.body)}
</div></main>
<footer class="site-footer"><div class="footer-invite"><p class="eyebrow">THE NEXT CONVERSATION</p><h2>Built to build.<br>Proven to work.</h2><p>Keter, Tiferet and Yesod, the Infinitum models that power ${marks(':\\ARCHITECT\\')}.</p><p class="footer-security">Built with the same security engineering as every Infinitum product.</p><a href="${ARCHITECT_URL}" class="button">${marks('Open :\\ARCHITECT\\')} <span aria-hidden="true">↗︎</span></a></div><div class="footer-columns"><div><a class="brand" href="/" aria-label="Infinitum AI home">${logo}</a><p>1629 K Street NW, Suite 300<br>Washington, D.C.</p></div><nav aria-label="Footer navigation"><a href="/architect">${marks(':\\ARCHITECT\\')}</a><a href="/models/keter">Keter</a><a href="/models/tiferet">Tiferet</a><a href="/models/yesod">Yesod</a><a href="/#compare">Compare models</a><a href="/#principles">Principles</a><a href="${CUMULUS_SIGNIN}">Cumulus ID</a><a href="https://infinitumcorporation.ai/" target="_blank" rel="noopener">${ext('Infinitum Corporation')}</a></nav><div><p class="eyebrow">CONNECT</p><a href="mailto:${CONTACT}">${CONTACT}</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Infinitum Corporation</span><span class="legal-links"><a href="https://infinitumcorporation.ai/privacy-policy">Privacy</a><a href="https://infinitumcorporation.ai/terms-of-use">Terms</a></span><a href="#top">Back to top ↑</a></div></footer>
</body>
</html>
`;
}
