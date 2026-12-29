'use strict';

const content = require('./content.cjs');

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toolkitHtml() {
  const groups = content.tools
    .map((group) => {
      const items = group.items
        .map(
          ([name, blurb, url]) => `      <article class="tool">
        <h3><a href="https://${escapeHtml(url)}">${escapeHtml(name)}</a></h3>
        <p>${escapeHtml(blurb)}</p>
        <p class="url">${escapeHtml(url)}</p>
      </article>`
        )
        .join('\n');
      return `    <section>
      <h2>${escapeHtml(group.group)}</h2>
${items}
    </section>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Heidelberg · Design toolkit</title>
  <link rel="stylesheet" href="site.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <p class="kicker">Bre Editorial Studio</p>
    <h1>My design toolkit</h1>
    <p>Public tools used to build and review the Heidelberg edition. External tools keep their own licenses.</p>
    <nav aria-label="Studio">
      <a href="index.html">Gallery</a>
      <a href="README.md">README</a>
      <a href="prompts/field-guide.txt">Prompts</a>
    </nav>
  </header>
  <main id="main">
${groups}
  </main>
  <footer>
    <p>Bre Editorial Studio · Heidelberg field notes</p>
  </footer>
</body>
</html>
`;
}

function galleryHtml() {
  const figures = content.pages
    .map(
      (page) => `      <figure>
        <a href="edition/${page.file}">
          <img src="edition/${page.file}" width="800" height="1000" alt="${escapeHtml(page.alt)}">
        </a>
        <figcaption><span>${String(page.number).padStart(2, '0')}</span> ${escapeHtml(page.title)}</figcaption>
      </figure>`
    )
    .join('\n');

  const promptBlocks = content.prompts
    .map(
      (prompt) => `      <article class="prompt">
        <h3>${escapeHtml(prompt.id)} · ${escapeHtml(prompt.title)}</h3>
        <pre id="prompt-${prompt.id}"><code>${escapeHtml(prompt.body)}</code></pre>
        <button type="button" data-copy="prompt-${prompt.id}">Copy prompt</button>
      </article>`
    )
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bre Editorial Studio · Heidelberg field guide</title>
  <meta name="description" content="A public editorial case study: nine designed pages, three agent skills, and reusable prompts for briefing an AI with visual references.">
  <link rel="stylesheet" href="site.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <p class="kicker">Bre Editorial Studio</p>
    <h1>How I teach agents to design with references</h1>
    <p>This is a public editorial case study. It shows how I choose a visual reference, tell an agent what to borrow, and review the result. It is for designers and people who direct agents.</p>
    <nav aria-label="Primary">
      <a href="#gallery">Nine pages</a>
      <a href="#prompts">Prompts</a>
      <a href="#skills">Skills</a>
      <a href="Heidelberg-Links.html">Toolkit</a>
      <a href="README.md">README</a>
    </nav>
  </header>
  <main id="main">
    <section id="gallery" aria-labelledby="gallery-heading">
      <h2 id="gallery-heading">The nine-page edition</h2>
      <p>Each page is a 1600 × 2000 PNG. Open a page to read it at full size.</p>
      <div class="gallery">
${figures}
      </div>
    </section>
    <section id="prompts" aria-labelledby="prompts-heading">
      <h2 id="prompts-heading">Copyable prompts</h2>
      <p>Replace the brackets with your brief. The same text lives in <a href="prompts/briefs.txt">prompts/briefs.txt</a> and <a href="prompts/field-guide.txt">prompts/field-guide.txt</a>.</p>
${promptBlocks}
      <article class="prompt">
        <h3>Reconstructed Heidelberg prompt</h3>
        <pre id="prompt-heidelberg"><code>${escapeHtml(content.heidelbergText().trim())}</code></pre>
        <button type="button" data-copy="prompt-heidelberg">Copy prompt</button>
      </article>
    </section>
    <section id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Public skills</h2>
      <ul class="skills">
        <li><a href="skills/design-discovery-lab/SKILL.md">Design Discovery Lab</a> compares layouts when concepts feel repetitive.</li>
        <li><a href="skills/invent-aesthetics/SKILL.md">Invent Aesthetics</a> develops a visual direction from a fixed brief.</li>
        <li><a href="skills/bre-editorial-studio/SKILL.md">Bre Editorial Studio</a> selects references and checks the final pages.</li>
      </ul>
    </section>
  </main>
  <footer>
    <p>Bre Editorial Studio · AI-assisted artwork and production. No license for redistribution is granted here.</p>
  </footer>
  <script>
    document.querySelectorAll('[data-copy]').forEach((button) => {
      button.addEventListener('click', async () => {
        const source = document.getElementById(button.getAttribute('data-copy'));
        const text = source ? source.innerText : '';
        try {
          await navigator.clipboard.writeText(text);
          button.textContent = 'Copied';
          setTimeout(() => { button.textContent = 'Copy prompt'; }, 1600);
        } catch (error) {
          button.textContent = 'Copy failed';
        }
      });
    });
  </script>
</body>
</html>
`;
}

function siteCss() {
  return `@font-face {
  font-family: "Cormorant Garamond";
  src: url("fonts/CormorantGaramond.ttf") format("truetype");
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Cormorant Garamond";
  src: url("fonts/CormorantGaramond-Italic.ttf") format("truetype");
  font-weight: 500;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: "DM Sans";
  src: url("fonts/DMSans.ttf") format("truetype");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "DM Mono";
  src: url("fonts/DMMono-Regular.ttf") format("truetype");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
:root {
  --midnight: #171f2b;
  --ivory: #f1e9dd;
  --champagne: #d8b985;
  --muted: #b8c5d6;
  --rule: #526173;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--midnight);
  color: var(--ivory);
  font: 18px/1.55 "DM Sans", sans-serif;
}
.skip {
  position: absolute;
  left: 12px;
  top: -40px;
  background: var(--ivory);
  color: var(--midnight);
  padding: 8px 12px;
}
.skip:focus { top: 12px; }
.site-header, main, footer {
  width: min(1080px, calc(100% - 32px));
  margin: 0 auto;
}
.site-header { padding: 32px 0 16px; }
.kicker {
  font: 500 13px/1.4 "DM Mono", monospace;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--champagne);
}
h1, h2, h3 { font-family: "Cormorant Garamond", serif; font-weight: 500; }
h1 { font-size: clamp(36px, 6vw, 64px); line-height: 1.05; margin: 8px 0 16px; }
h2 { font-size: 32px; margin: 0 0 12px; }
h3 { font-size: 26px; margin: 0 0 8px; }
a { color: var(--champagne); }
a:focus, button:focus { outline: 2px solid var(--ivory); outline-offset: 3px; }
nav { display: flex; flex-wrap: wrap; gap: 12px 18px; margin: 20px 0 8px; }
nav a { font: 500 14px/1.4 "DM Mono", monospace; text-decoration: none; }
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}
figure { margin: 0; }
figure img { width: 100%; height: auto; display: block; background: #10161f; }
figcaption {
  margin-top: 8px;
  font: 14px/1.4 "DM Mono", monospace;
  color: var(--muted);
}
figcaption span { color: var(--champagne); margin-right: 8px; }
.prompt, .tool {
  border-top: 1px solid var(--rule);
  padding: 18px 0;
}
pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  background: #1c2634;
  padding: 14px;
  font: 15px/1.5 "DM Sans", sans-serif;
}
button {
  background: transparent;
  color: var(--ivory);
  border: 1px solid var(--champagne);
  padding: 8px 12px;
  font: 500 13px/1.3 "DM Mono", monospace;
  cursor: pointer;
}
.skills { padding-left: 1.2em; }
.url { color: var(--muted); font: 14px/1.4 "DM Mono", monospace; }
footer { padding: 32px 0 48px; color: var(--muted); border-top: 1px solid var(--rule); margin-top: 32px; }
`;
}

module.exports = { toolkitHtml, galleryHtml, siteCss, escapeHtml };
