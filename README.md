# Bre Editorial Studio

This is a public editorial case study. It contains a nine-page Heidelberg field guide, three agent skills, and reusable prompts that show how I choose a visual reference, tell an agent what to borrow, and review the result. It is for designers and people who direct agents.

[Open the gallery](index.html) · [Prompts](prompts/field-guide.txt) · [Heidelberg brief](prompts/heidelberg.txt) · [Skills](#skills) · [Toolkit](Heidelberg-Links.html) · [Rebuild locally](#render-locally)

<table>
  <tr>
    <td><a href="edition/Studio-01.png"><img src="edition/Studio-01.png" width="150" alt="Cover: How I teach my agents to design with references, with Lisbon, Granada and Rhine arched illustrations."></a></td>
    <td><a href="edition/Studio-02.png"><img src="edition/Studio-02.png" width="150" alt="Three-column routing board for Design Discovery Lab, Invent Aesthetics and Bre Editorial Studio."></a></td>
    <td><a href="edition/Studio-03.png"><img src="edition/Studio-03.png" width="150" alt="Three fill-in prompts: choose a reference, test the layout, and save the revision."></a></td>
  </tr>
  <tr>
    <td><a href="edition/Studio-04.png"><img src="edition/Studio-04.png" width="150" alt="Annotated comparison of Lisbon Sunshine as a grid and Rhine Express as a timeline."></a></td>
    <td><a href="edition/Studio-05.png"><img src="edition/Studio-05.png" width="150" alt="Ivory specification sheet for Amalfi Coast v2 with the eight-page preview and labeled color swatches."></a></td>
    <td><a href="edition/Studio-06.png"><img src="edition/Studio-06.png" width="150" alt="Visual QA page with five review questions beside a phone-width proof of the cover."></a></td>
  </tr>
  <tr>
    <td><a href="edition/Studio-07.png"><img src="edition/Studio-07.png" width="150" alt="Reconstructed Heidelberg production prompt in five labeled sections."></a></td>
    <td><a href="edition/Studio-08.png"><img src="edition/Studio-08.png" width="150" alt="Design toolkit grouped into open source, saved project tools, and workspace tools."></a></td>
    <td><a href="edition/Studio-09.png"><img src="edition/Studio-09.png" width="150" alt="Artwork credits as a two-by-two plate of Lisbon, Granada, Rhine and Amalfi illustrations."></a></td>
  </tr>
</table>

## What I borrowed

| Artwork preview | What I borrowed |
| --- | --- |
| [Lisbon Sunshine](assets/lisbon-sunshine.jpg) | The yellow tram and a grid for comparing parts |
| [Granada Courtyard](assets/granada-courtyard.jpg) | The arch that frames each cover illustration |
| [Rhine Express](assets/rhine-express.jpg) | The red train and a timeline for handoffs |
| [Amalfi Coast v2](assets/amalfi-coast-v2.jpg) | A recurring painted border across eight layouts |

## Try a brief

> Turn a refund review into two layouts with identical facts. Show who makes the decision in each version. Explain which layout makes the handoff clearer at phone size.

Start with the [prompt collection](prompts/field-guide.txt) or the [reconstructed Heidelberg brief](prompts/heidelberg.txt). The public skills are self-contained adaptations. Open a file and supply its instructions with your own references.

## Skills

- [Design Discovery Lab](skills/design-discovery-lab/SKILL.md) compares layouts.
- [Invent Aesthetics](skills/invent-aesthetics/SKILL.md) develops visual directions.
- [Bre Editorial Studio](skills/bre-editorial-studio/SKILL.md) selects references and checks the final pages.

## Render locally

Use Node.js 20 or newer. The build registers the vendored fonts in `fonts/`: Cormorant Garamond, DM Sans and DM Mono. Those files stay under the SIL Open Font License. Run from any directory; the scripts resolve the repository root themselves.

```sh
npm ci
npm run build
npm test
```

The build writes a staging copy to `dist/`, then publishes nine 1600 × 2000 PNGs, the prompt files, `index.html`, `site.css` and `Heidelberg-Links.html`. Shared drawing code lives in `src/`. Page copy and prompts live in `src/content.cjs`, so the rendered pages and the text files stay aligned. The drawing grid is 800 × 1000 at double resolution. Heidelberg uses midnight `#171F2B`, ivory `#F1E9DD` and champagne `#D8B985`. Page 5 uses the Amalfi ivory ground `#FFFBF2`.

`npm test` checks image dimensions, font files, generated prompt text, HTML landmarks, and private-link or token patterns. Text that does not fit its measure fails the build. Review changes visually before publishing.

## Credits and reuse

Bre Editorial Studio · AI-assisted artwork and production. This repository contains selected editorial previews and public adaptations. No license for redistribution of the artwork, writing or code is granted here. External tools and fonts have their own licenses.
