# Bre Editorial Studio

I keep a library of examples because “make it look like me” leaves too many decisions open. The Heidelberg field guide shows how I choose a reference, tell an agent what to borrow, and review the result.

<img src="edition/Studio-01.png" width="420" alt="Heidelberg cover with Lisbon, Granada and Rhine illustrations"> 

## Explore the collection

[Skills](edition/Studio-02.png) · [Prompts](edition/Studio-03.png) · [Visual critique](edition/Studio-04.png) · [Amalfi specifications](edition/Studio-05.png) · [Review checklist](edition/Studio-06.png) · [Reconstructed brief](edition/Studio-07.png) · [Tools](edition/Studio-08.png) · [Art credits](edition/Studio-09.png)

| Artwork preview | What I borrowed |
| --- | --- |
| [Lisbon Sunshine](assets/z14.jpg) | The yellow tram and a grid for comparing parts |
| [Granada Courtyard](assets/z25.jpg) | The arch that frames each cover illustration |
| [Rhine Express](assets/z35.jpg) | The red train and a timeline for handoffs |
| [Amalfi Coast v2](assets/z40.jpg) | A recurring painted border across eight layouts |

## Try a brief

> Turn a refund review into two layouts with identical facts. Show who makes the decision in each version. Explain which layout makes the handoff clearer at phone size.

Start with the [prompt collection](prompts/field-guide.txt) or the [reconstructed Heidelberg brief](prompts/heidelberg.txt). The public skills are self-contained adaptations. Open a file and supply its instructions with your own references.

- [Design Discovery Lab](skills/design-discovery-lab/SKILL.md) compares layouts.
- [Invent Aesthetics](skills/invent-aesthetics/SKILL.md) develops visual directions.
- [Bre Editorial Studio](skills/bre-editorial-studio/SKILL.md) selects references and checks the final pages.

## Render locally

Install Node.js with npm and the desktop fonts [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond), [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [DM Mono](https://fonts.google.com/specimen/DM+Mono). Font substitution can change line breaks. Run from the repository root.

~~~sh
npm install
npm run build
npm test
~~~

The build refreshes nine 1600 × 2000 PNGs, two text prompts and the HTML tools directory. Edit render.cjs for the first six pages, extra.cjs for the reconstructed prompt, resources.cjs for the toolkit and credits.cjs for artwork credits. The drawing grid is 800 × 1000 at double resolution. Heidelberg uses midnight #171F2B, ivory #F1E9DD and champagne #D8B985.

The checks cover image dimensions, expected artwork filenames and common private link patterns. Review changes visually before publishing.

## Credits and reuse

Bre Editorial Studio · AI-assisted artwork and production. This repository contains selected editorial previews and public adaptations. No license for redistribution of the artwork, writing or code is granted here. External tools and fonts have their own licenses.
