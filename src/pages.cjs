'use strict';

const { createStudio } = require('./canvas.cjs');
const content = require('./content.cjs');

async function renderCover() {
  const page = createStudio(1);
  page.begin();
  page.coverHeadline([{ text: 'How I teach my agents' }], 48, 148, 62);
  page.coverHeadline(
    [{ text: 'to design ' }, { text: 'with references', italic: true }],
    48,
    220,
    60
  );

  await page.drawArch(content.assets.lisbon, content.crops.lisbonScene, 56, 268, 196, 228);
  await page.drawArch(content.assets.granada, content.crops.granadaArch, 292, 248, 216, 248);
  await page.drawArch(content.assets.rhine, content.crops.rhineTrain, 548, 268, 196, 228);
  page.label('09   LISBON', 92, 524, page.theme.ink, 140);
  page.label('20   GRANADA', 348, 524, page.theme.ink, 140);
  page.label('30   RHINE', 596, 524, page.theme.ink, 140);

  page.line(552);
  page.headline('Inside my Notion Design Hub', 48, 612, 46);
  page.paragraph(
    'I can give an agent three examples I love and still get a design I hate. So I tell it which decision each reference should help it make.',
    48,
    658,
    704,
    { size: 24, leading: 1.38 }
  );

  page.line(748);
  page.label('IN THIS GUIDE', 48, 782, page.theme.accent, 160);
  const contents = [
    ['02', 'Skills'],
    ['03', 'Prompts'],
    ['04', 'Comparison'],
    ['05', 'Exact specs'],
    ['06', 'Visual review'],
    ['07', 'Full prompt'],
    ['08', 'Toolkit'],
    ['09', 'Art credits'],
  ];
  contents.forEach(([number, title], index) => {
    const col = index < 4 ? 0 : 1;
    const row = index % 4;
    const x = 48 + col * 360;
    const y = 818 + row * 28;
    page.label(number, x, y, page.theme.accent, 40);
    page.text(title, x + 48, y, { size: 20, maxWidth: 280 });
  });
  return page.toBuffer();
}

async function renderSkills() {
  const page = createStudio(2);
  page.begin();
  page.headline('Route the request first', 48, 128, 50);
  page.paragraph(
    'I separate finding a new direction from reproducing a design I’ve already chosen. Match the request to one skill before any layout work starts.',
    48,
    172,
    704,
    { size: 22 }
  );

  page.line(248);
  content.skills.forEach((skill, index) => {
    const x = 48 + index * 240;
    if (index) page.rect(x - 16, 248, 1, 660, page.theme.rule);
    page.label(`${skill.id}   /   REQUEST`, x, 284, page.theme.accent, 208);
    page.paragraph(`“${skill.quote}”`, x, 328, 208, {
      size: 26,
      family: 'Cormorant Garamond',
      leading: 1.2,
      weight: '500',
    });
    page.label(skill.file, x, 436, page.theme.muted, 208);
    page.paragraph(skill.use, x, 476, 208, { size: 18, leading: 1.38 });
    page.line(760, x, 208);
    page.label('KEEP FIXED', x, 792, page.theme.accent, 208);
    page.paragraph(skill.keep, x, 824, 208, { size: 18, leading: 1.35 });
  });
  return page.toBuffer();
}

async function renderPrompts() {
  const page = createStudio(3);
  page.begin();
  page.headline('Three prompts to try', 48, 128, 50);
  page.paragraph(
    'Replace the brackets with your brief. Give the agent access to the gallery or attach the reference images.',
    48,
    172,
    704,
    { size: 22 }
  );

  content.prompts.forEach((prompt, index) => {
    const y = 236 + index * 224;
    page.line(y);
    page.label(prompt.id, 48, y + 40, page.theme.accent, 60);
    page.headline(prompt.title, 120, y + 44, 32, 620);
    page.paragraph(prompt.body, 48, y + 88, 704, { size: 21, leading: 1.4 });
    page.label('REPLACE THE BRACKETS WITH YOUR BRIEF', 48, y + 196, page.theme.muted, 420);
  });
  return page.toBuffer();
}

async function renderComparison() {
  const page = createStudio(4);
  page.begin();
  page.headline('Borrow the layout decision', 48, 124, 48);
  page.paragraph(
    'Open the original artwork. Name the layout decision you’re borrowing and explain why it fits this reader. Keep the example’s numbers and claims out of my draft.',
    48,
    160,
    704,
    { size: 20 }
  );

  for (const [index, item] of content.comparisons.entries()) {
    const x = 48 + index * 364;
    page.label(item.callout, x, 268, page.theme.accent, 120);
    await page.drawAsset(content.assets[item.asset], null, x, 280, 286, 286 * (545 / 385));
    page.headline(item.title, x, 704, 28, 340);
    page.paragraph(item.borrow, x, 734, 340, { size: 18, leading: 1.32 });
    page.paragraph(item.leave, x, 800, 340, { size: 18, leading: 1.32, color: page.theme.muted });
  }

  page.line(856);
  page.label('LAST EDIT BEFORE EXPORT', 48, 882, page.theme.accent, 280);
  page.paragraph(
    'Delete any sentence that could appear in an unrelated guide. Replace it with a decision, an example or a source.',
    48,
    908,
    704,
    { size: 18, leading: 1.28 }
  );
  return page.toBuffer();
}

async function renderSpecs() {
  const page = createStudio(5, 'ivory');
  page.begin();
  page.headline('Exact specs for Amalfi Coast v2', 48, 124, 42);
  page.label('FROM MY NOTION GALLERY    /    SOCIAL MEDIA DESIGNS', 48, 156, page.theme.accent, 704);

  await page.drawAsset(content.assets.amalfi, null, 48, 180, 300, 300 * (1863 / 750));
  page.strokeRect(48, 180, 300, 300 * (1863 / 750), page.theme.rule, 1);

  let y = 180;
  content.amalfiSpecs.forEach(([title, body]) => {
    page.line(y, 372, 380, page.theme.rule);
    page.headline(title, 372, y + 36, 28, 380, page.theme.accent);
    const next = page.paragraph(body, 372, y + 68, 380, { size: 18, leading: 1.35 });
    y = Math.max(y + 150, next + 16);
  });

  page.label('PALETTE', 372, 792, page.theme.accent, 120);
  content.amalfiSwatches.forEach(([hex, name], index) => {
    const x = 372 + (index % 3) * 128;
    const sy = 808 + Math.floor(index / 3) * 58;
    page.rect(x, sy, 116, 22, hex);
    page.strokeRect(x, sy, 116, 22, page.theme.ink, 1.5);
    page.label(name.toUpperCase(), x, sy + 38, page.theme.muted, 116);
    page.label(hex, x, sy + 54, page.theme.ink, 116);
  });
  return page.toBuffer();
}

async function renderReview(coverPng) {
  const page = createStudio(6);
  page.begin();
  page.headline('Before I save a new design', 48, 124, 46);
  page.paragraph(
    'I ask the agent to render the full set at phone size and flag the first thing it would fix. These are the five checks in my Art Direction & Visual QA page.',
    48,
    164,
    704,
    { size: 21 }
  );

  content.checks.forEach(([title, question], index) => {
    const y = 236 + index * 108;
    page.strokeRect(48, y, 26, 26, page.theme.accent, 1.5);
    page.label(`0${index + 1}`, 86, y + 18, page.theme.accent, 36);
    page.headline(title, 128, y + 20, 24, 300);
    page.paragraph(question, 128, y + 50, 300, { size: 17, leading: 1.32 });
  });

  page.line(236, 452, 1, page.theme.rule);
  page.rect(451, 236, 1, 560, page.theme.rule);
  page.label('PHONE PROOF   /   390 PX', 476, 260, page.theme.accent, 276);
  if (coverPng) {
    const { loadImage } = require('@napi-rs/canvas');
    const cover = await loadImage(coverPng);
    const phoneW = 210;
    const phoneH = phoneW * (2000 / 1600);
    page.ctx.drawImage(cover, 508, 280, phoneW, phoneH);
    page.strokeRect(508, 280, phoneW, phoneH, page.theme.gold, 1);
  }
  page.paragraph(
    'If the caption is doing the work, the page fails. What do I notice first without zooming?',
    476,
    568,
    276,
    { size: 18, leading: 1.35 }
  );

  page.line(828);
  page.headline('What goes back into Notion', 48, 868, 30);
  page.paragraph(
    'Keep approved details fixed. Compare the edit with the original. Save the files, preview, prompt and status, then link one index record.',
    48,
    904,
    704,
    { size: 18 }
  );
  return page.toBuffer();
}

async function renderPromptSheet() {
  const page = createStudio(7);
  page.begin();
  page.headline('The Heidelberg prompt', 48, 124, 48);
  page.label('RECONSTRUCTED FROM THE FINISHED PAGES AND THEIR CODE', 48, 156, page.theme.accent, 704);

  content.heidelbergSections.forEach(([title, body], index) => {
    const y = 188 + index * 144;
    page.rect(48, y, 8, 124, page.theme.accent);
    page.label(`0${index + 1}`, 76, y + 28, page.theme.accent, 40);
    page.headline(title, 124, y + 32, 28, 200);
    page.paragraph(body, 124, y + 64, 628, { size: 18, leading: 1.34 });
  });
  return page.toBuffer();
}

async function renderToolkit() {
  const page = createStudio(8);
  page.begin();
  page.headline('My design toolkit', 48, 124, 50);

  let y = 168;
  content.tools.forEach((group) => {
    page.label(group.group, 48, y, page.theme.accent, 704);
    y += 18;
    group.items.forEach(([name, blurb, url]) => {
      page.line(y, 48, 704);
      page.headline(name, 48, y + 32, 26, 240);
      page.text(blurb, 300, y + 28, { size: 18, maxWidth: 452 });
      page.label(url, 300, y + 52, page.theme.muted, 452);
      y += 68;
    });
    y += 22;
  });
  return page.toBuffer();
}

async function renderCredits() {
  const page = createStudio(9);
  page.begin();
  page.headline('The art behind Heidelberg', 48, 124, 46);
  page.paragraph(
    'I built the cover from three illustrations I’d already saved in my Notion Design Hub. Here’s where each piece came from.',
    48,
    164,
    704,
    { size: 21 }
  );

  for (const [index, item] of content.credits.entries()) {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = 48 + col * 364;
    const y = 236 + row * 340;
    await page.drawAsset(content.assets[item.asset], content.crops[item.crop], x, y, 340, 188);
    page.strokeRect(x, y, 340, 188, page.theme.gold, 1);
    page.label(item.kicker, x, y + 216, page.theme.accent, 340);
    page.headline(item.title, x, y + 250, 28, 340);
    page.paragraph(item.copy, x, y + 280, 340, { size: 17, leading: 1.32 });
  }
  return page.toBuffer();
}

async function renderAllPages() {
  const cover = await renderCover();
  const pages = [
    cover,
    await renderSkills(),
    await renderPrompts(),
    await renderComparison(),
    await renderSpecs(),
    await renderReview(cover),
    await renderPromptSheet(),
    await renderToolkit(),
    await renderCredits(),
  ];
  return pages;
}

module.exports = {
  renderAllPages,
  renderCover,
  renderSkills,
  renderPrompts,
  renderComparison,
  renderSpecs,
  renderReview,
  renderPromptSheet,
  renderToolkit,
  renderCredits,
};
