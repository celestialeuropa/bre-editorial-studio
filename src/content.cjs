'use strict';

const palette = {
  midnight: '#171F2B',
  ivory: '#F1E9DD',
  champagne: '#D8B985',
  gold: '#C5A675',
  rule: '#526173',
  muted: '#B8C5D6',
  amalfiIvory: '#FFFBF2',
  navy: '#101E40',
  cobalt: '#103FAC',
  marine: '#164194',
  slate: '#8296B5',
};

const assets = {
  lisbon: 'lisbon-sunshine.jpg',
  granada: 'granada-courtyard.jpg',
  rhine: 'rhine-express.jpg',
  amalfi: 'amalfi-coast-v2.jpg',
};

const crops = {
  lisbonScene: [17, 38, 172, 113],
  lisbonSquare: [48, 38, 113, 113],
  granadaArch: [128, 88, 124, 122],
  rhineBanner: [16, 30, 352, 175],
  rhineScene: [16, 112, 352, 93],
  rhineTrain: [198, 42, 160, 150],
  amalfiHero: [18, 52, 344, 92],
};

const prompts = [
  {
    id: '01',
    title: 'Choose a reference',
    body: 'Open [gallery] and inspect two designs for [topic]. My reader needs to [task]. Tell me what each layout makes easy to understand. Pick one and explain what you’d leave out.',
  },
  {
    id: '02',
    title: 'Test the layout',
    body: 'Use the same copy to sketch a timeline and a side-by-side comparison. Tell me which one makes [decision] easier. Keep the facts and the palette fixed.',
  },
  {
    id: '03',
    title: 'Save the revision',
    body: 'I approved [element] for [project]. I rejected [element]. Show me the proposed gallery entry with the preview, source links, reusable prompt and status. Flag anything you couldn’t verify.',
  },
];

const antiSlopPrompt =
  'Open the original artwork. Explain what layout decision you borrowed and why it fits the reader. Remove any claim or number copied from the reference that my sources do not support. Replace generic filler with a sourced example or cut it. Render at phone size. Identify the weakest page, lock approved elements, revise only the problem area and compare both versions side by side.';

const amalfiInstructions = [
  'Type · Cormorant Garamond Medium for titles and section headings. Reserve Medium Italic for emphasis and numerals. Use DM Sans Regular for body copy and SemiBold for tracked uppercase labels.',
  'Palette · Ivory #FFFBF2 · navy #101E40 · cobalt #103FAC · marine blue #164194 · fine rules #8296B5. Keep lemon yellow and bougainvillea pink in the artwork.',
  'Layout · Use a 1080 × 1350 canvas with 62 px side margins. Run a 52 px strip of blue and yellow painted ceramic tiles across the top. Set the studio and edition in the masthead, with the section and page count in the footer. Use 82 px for standard headlines, 48 px for subheads and 31–34 px for body text.',
  'Illustration brief · Paint a wide Italian travel panorama in gouache on ivory paper. Use cobalt water, warm cliffside homes, detailed brushwork and crisp Mediterranean sunlight. Leave all lettering out of the painting. Set the type separately.',
  'Sequence · Open in Positano. Move through sailboats, Ravello gardens, a fishing harbor and a coastal road. Close at sunset. Leave the scorecard and checklist free of scenery. Use fine rules, italic numerals and outline checkboxes in place of shaded icons.',
];

const skills = [
  {
    id: '01',
    file: 'design-discovery-lab',
    quote: 'These all look the same.',
    use: 'Ask for different page structures using the same content. A timeline and a comparison table force different reading paths.',
    keep: 'Same copy, same facts, same palette.',
  },
  {
    id: '02',
    file: 'invent-aesthetics',
    quote: 'I want a new visual identity.',
    use: 'Hold the task constant. Explore the type, illustration style and materials together so I can judge a complete direction.',
    keep: 'Same brief. Three complete directions.',
  },
  {
    id: '03',
    file: 'bre-editorial-studio',
    quote: 'Use my saved references.',
    use: 'Read my brief, open the relevant Notion gallery and check the project status. Choose one main layout and at most one secondary quality.',
    keep: 'Saved specs. No invented evidence.',
  },
];

const comparisons = [
  {
    asset: 'lisbon',
    title: 'Lisbon Sunshine',
    borrow: 'Use a grid when readers need to compare parts. Give each part its own diagram.',
    leave: 'Don’t force eight steps just because Lisbon has eight.',
    callout: 'GRID',
  },
  {
    asset: 'rhine',
    title: 'Rhine Express',
    borrow: 'Use a timeline when sequence matters. Show who acted and where the wait happened.',
    leave: 'Never invent timestamps to fill the page.',
    callout: 'TIMELINE',
  },
];

const amalfiSpecs = [
  ['Page', '1080 × 1350 px. Side margins 62 px. Run a 52 px painted tile strip across the top.'],
  ['Type', 'Cormorant Garamond Medium at 82 px for headlines and 48 px for subheads. Medium Italic for numerals and emphasis.'],
  ['Body', 'DM Sans Regular, 31–34 px. Use SemiBold for spaced uppercase labels.'],
  ['Artwork', 'Paint the coast in gouache. Set lettering separately. Keep the scorecard and checklist free of scenery.'],
];

const amalfiSwatches = [
  ['#FFFBF2', 'Ivory'],
  ['#101E40', 'Navy'],
  ['#103FAC', 'Cobalt'],
  ['#164194', 'Marine'],
  ['#8296B5', 'Rules'],
];

const checks = [
  ['Idea', 'Can I tell what the illustration is explaining without reading the caption?'],
  ['Objects', 'Do the hands, objects and perspective work together physically?'],
  ['Facts', 'Check landmarks, geography, flags and lettering against the reference.'],
  ['Medium', 'Do the light, brushwork and colors belong in the same scene?'],
  ['Phone view', 'What do I notice first? Can I still read the example without zooming?'],
];

const heidelbergSections = [
  [
    'Brief',
    'Create nine 1600 × 2000 PNGs about how I use my Notion Design Hub with AI agents. Write in first person. Assume readers already know how to connect Notion. Exclude all private content and navigation.',
  ],
  [
    'References',
    'Open Social Media designs, the Production Playbook and Art Direction & Visual QA. Inspect the artwork. Use my saved specs exactly. Label new prompts and never invent evidence or approval.',
  ],
  [
    'Art direction',
    'Use midnight #171F2B, ivory #F1E9DD and champagne #D8B985. Set headlines in Cormorant Garamond. Keep the gold italic accent on the cover. Set body in DM Sans and labels in DM Mono. Use 96 px side margins on the export canvas and fine rules.',
  ],
  [
    'Sequence',
    'Open with three arches from Lisbon, Granada and Rhine. Then show skill routing, three prompts to try, an annotated Lisbon and Rhine comparison, exact Amalfi Coast v2 specs on an ivory page, a phone-size review, the reconstructed prompt, the toolkit and artwork credits.',
  ],
  [
    'Final pass',
    'Explain how to save files, add the preview and prompt to the gallery and link one index record. Render at phone size. Fix clipping and preserve approved details. Export the prompts as plain text too.',
  ],
];

const tools = [
  {
    group: '01   /   OPEN SOURCE USED FOR HEIDELBERG',
    items: [
      ['Node.js', 'Runs the JavaScript that builds each page.', 'github.com/nodejs/node'],
      ['@napi-rs/canvas', 'Draws the text, crops the art and exports PNGs.', 'github.com/Brooooooklyn/canvas'],
      ['Google Fonts', 'Cormorant Garamond, DM Sans and DM Mono.', 'github.com/google/fonts'],
    ],
  },
  {
    group: '02   /   SAVED FOR OTHER PROJECTS',
    items: [
      ['Impeccable', 'Critique a layout and flag generic UI patterns.', 'github.com/pbakaus/impeccable'],
      ['extract-taste', 'Identify the type and colors in a reference.', 'github.com/ibelick/skills'],
      ['HyperFrames', 'Build a video composition in HTML.', 'github.com/heygen-com/hyperframes'],
      ['OpenScreen', 'Record a walkthrough of a working product.', 'github.com/getopenscreen/openscreen'],
    ],
  },
  {
    group: '03   /   WORKSPACE AND AI TOOLS',
    items: [
      ['Notion', 'Organize references and record design decisions.', 'www.notion.com'],
      ['ChatGPT', 'Draft the brief and revise the rendering code.', 'chatgpt.com'],
    ],
  },
];

const credits = [
  {
    asset: 'lisbon',
    crop: 'lisbonScene',
    kicker: '09   /   COVER + PAGE 04',
    title: 'Lisbon Sunshine',
    copy: 'The yellow tram fills the left arch. The full page shows how I use a grid to teach several ideas at once.',
  },
  {
    asset: 'granada',
    crop: 'granadaArch',
    kicker: '20   /   COVER',
    title: 'Granada Courtyard',
    copy: 'The garden sits in the middle. I borrowed the shape of its doorway for all three windows on the cover.',
  },
  {
    asset: 'rhine',
    crop: 'rhineScene',
    kicker: '30   /   COVER + PAGE 04',
    title: 'Rhine Express',
    copy: 'The red train closes the triptych. The original timeline shows when an agent stops for approval.',
  },
  {
    asset: 'amalfi',
    crop: 'amalfiHero',
    kicker: 'FIELD MANUAL   /   PAGE 05',
    title: 'Amalfi Coast v2',
    copy: 'The eight-page preview shows how I repeat the tile border while changing the scenery and layout.',
  },
];

const pages = [
  { number: 1, file: 'Studio-01.png', title: 'Cover', alt: 'Cover: How I teach my agents to design with references, with Lisbon, Granada and Rhine arched illustrations.' },
  { number: 2, file: 'Studio-02.png', title: 'Skills', alt: 'Three-column routing board for Design Discovery Lab, Invent Aesthetics and Bre Editorial Studio.' },
  { number: 3, file: 'Studio-03.png', title: 'Prompts', alt: 'Three fill-in prompts: choose a reference, test the layout, and save the revision.' },
  { number: 4, file: 'Studio-04.png', title: 'Comparison', alt: 'Annotated comparison of Lisbon Sunshine as a grid and Rhine Express as a timeline.' },
  { number: 5, file: 'Studio-05.png', title: 'Amalfi specs', alt: 'Ivory specification sheet for Amalfi Coast v2 with the eight-page preview and labeled color swatches.' },
  { number: 6, file: 'Studio-06.png', title: 'Review', alt: 'Visual QA page with five review questions beside a phone-width proof of the cover.' },
  { number: 7, file: 'Studio-07.png', title: 'Heidelberg prompt', alt: 'Reconstructed Heidelberg production prompt in five labeled sections.' },
  { number: 8, file: 'Studio-08.png', title: 'Toolkit', alt: 'Design toolkit grouped into open source, saved project tools, and workspace tools.' },
  { number: 9, file: 'Studio-09.png', title: 'Art credits', alt: 'Artwork credits as a two-by-two plate of Lisbon, Granada, Rhine and Amalfi illustrations.' },
];

function briefsText() {
  return prompts.map((prompt) => `${prompt.title}\n${prompt.body}`).join('\n\n') + '\n';
}

function fieldGuideText() {
  return [
    briefsText().trimEnd(),
    '',
    'ANTI-AI SLOP REVIEW • NEW PROMPT',
    '',
    antiSlopPrompt,
    '',
    'AMALFI COAST V2 • ORIGINAL NOTION INSTRUCTIONS',
    '',
    amalfiInstructions.join('\n\n'),
    '',
  ].join('\n');
}

function heidelbergText() {
  return (
    'HEIDELBERG  /  RECONSTRUCTED PRODUCTION PROMPT\n\n' +
    heidelbergSections.map(([title, body]) => `${title.toUpperCase()}\n${body}`).join('\n\n') +
    '\n'
  );
}

module.exports = {
  palette,
  assets,
  crops,
  prompts,
  antiSlopPrompt,
  amalfiInstructions,
  skills,
  comparisons,
  amalfiSpecs,
  amalfiSwatches,
  checks,
  heidelbergSections,
  tools,
  credits,
  pages,
  briefsText,
  fieldGuideText,
  heidelbergText,
};
