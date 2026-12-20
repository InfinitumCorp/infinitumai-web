export const SITE = 'https://www.infinitumai.com';
export const ARCHITECT_URL = 'https://rchtch.app';
export const CUMULUS_SIGNIN = 'https://id.cumuluscloud.app';
export const CONTACT = 'info@infinitumcorporation.ai';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const navLinks = [
  ['/architect', 'ARCHITECT'],
  ['/models', 'Models'],
  ['/research', 'Research'],
  ['/company', 'Company']
];

export function layout({ path, title, description, body }) {
  const ampKey = process.env.AMPLITUDE_API_KEY || '';
  const full = title ? `${title} | Infinitum AI` : 'Infinitum AI | Home of ARCHITECT';
  const nav = navLinks
    .map(([href, label]) => `<li><a href="${href}"${path.startsWith(href) ? ' aria-current="page"' : ''}>${label}</a></li>`)
    .join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path === '/' ? '' : path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Infinitum AI">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${path === '/' ? '' : path}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#ffffff">
<meta name="amplitude-key" content="${esc(ampKey)}">
<link rel="icon" href="/assets/brand/icon-white-bg.png">
<link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/site.css">
<script src="/assets/vendor/amplitude-2.49.2.min.js" defer></script>
<script src="/assets/analytics.js" defer></script>
<script src="/assets/site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Infinitum AI home"><img src="/assets/brand/icon-white-bg.png" alt="" width="30" height="30"><span><b>Infinitum</b> AI</span></a>
    <button class="menu-btn" aria-expanded="false" aria-label="Menu">Menu</button>
    <ul>${nav}</ul>
    <div class="cta">
      <a class="btn btn-ghost btn-sm" href="${CUMULUS_SIGNIN}">Sign in with Cumulus ID</a>
      <a class="btn btn-dark btn-sm" href="${ARCHITECT_URL}">Try ARCHITECT</a>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="footer">
  <div class="wrap">
    <div class="cols">
      <div>
        <a class="brand" href="/"><img src="/assets/brand/icon-white-bg.png" alt="" width="30" height="30"><span><b>Infinitum</b> AI</span></a>
        <p style="margin-top:18px;max-width:300px">The model lab of Infinitum Corporation. We build ARCHITECT and the models that power it.</p>
      </div>
      <div><h4>Product</h4><ul>
        <li><a href="/architect">ARCHITECT</a></li>
        <li><a href="${ARCHITECT_URL}">Open ARCHITECT</a></li>
        <li><a href="${CUMULUS_SIGNIN}">Create a Cumulus ID</a></li>
      </ul></div>
      <div><h4>Models</h4><ul>
        <li><a href="/models/keter">Keter</a></li>
        <li><a href="/models/tiferet">Tiferet</a></li>
        <li><a href="/models/yesod">Yesod</a></li>
        <li><a href="/models">Compare models</a></li>
      </ul></div>
      <div><h4>Research</h4><ul>
        <li><a href="/research">Principles</a></li>
        <li><a href="/research#notes">Field notes</a></li>
      </ul></div>
      <div><h4>Company</h4><ul>
        <li><a href="/company">About</a></li>
        <li><a href="https://infinitumcorporation.ai">Infinitum Corporation</a></li>
        <li><a href="mailto:${CONTACT}">Contact</a></li>
      </ul></div>
    </div>
    <div class="base">
      <span>&copy; ${new Date().getFullYear()} Infinitum Corporation&reg;. All rights reserved.</span>
      <span>1629 K Street NW, Suite 300, Washington, DC 20006</span>
    </div>
  </div>
</footer>
</body>
</html>
`;
}
