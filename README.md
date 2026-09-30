# Résumé — Tanbir Mahmud

A single-page résumé for **Tanbir Mahmud**, WordPress & front-end developer (Dhaka, Bangladesh), built as static HTML with Tailwind CSS and published from `docs/` via GitHub Pages.

**Live:** <https://mt-tanbir.github.io/resume-of-tanbir/>

## Getting started

```bash
npm install
npm run serve   # watch CSS + live-reload server on ./docs
npm run build   # minified production build to docs/build.css
```

## Layout

| Path | Purpose |
| --- | --- |
| `docs/index.html` | The styled résumé — the page people read |
| `docs/resume-print.html` | Plain-text/ATS version behind **Download PDF**: one column, no icons, system font stack, self-contained `<style>` on a 12px root so every role clears 9pt in print |
| `docs/build.css` | Compiled Tailwind output (committed so Pages can serve it) |
| `docs/fonts.css` | `@font-face` rules for the two self-hosted variable families |
| `docs/fonts/` | `SpaceGrotesk-var.woff2` (headings) and `Inter-var.woff2` (body) |
| `tailwind.css` | Tailwind entrypoint plus print and root-font-size rules |
| `tailwind.config.js` | Letter-sized page scale, type scale, palette, print utilities |

## Notes

- Built on **Tailwind CSS v4**, which is wired up through `@tailwindcss/postcss`. The v3-era `tailwind.config.js` is still used, loaded explicitly by the `@config` directive at the top of `tailwind.css`.
- Type is **Space Grotesk** for headings and **Inter** for body copy, both self-hosted as a single variable `.woff2` per family — no Google Fonts request. Icons are inline SVG, so the page renders identically offline and when printed to PDF. Date columns use Inter's tabular numerals (`.tabular-nums`) rather than a third, monospaced family.
- Two exports, on purpose:
  - **Download PDF** → `resume-print.html?print=1`, which auto-opens the print dialog on the single-column plain version. This is the file to send through an applicant tracking system; verify a build with `pdftotext -layout out.pdf -`.
  - **Print this page** → prints the styled page as-is, for a human reader.
- Both versions are tuned to exactly **one Letter page**. `docs/index.html` fits inside a fixed-height column (`h-letter-col-full`, 83.34rem), so content that overflows is silently clipped rather than reflowed — after editing copy, re-check the fit and confirm the PDF is still one page. That budget is derived, not chosen: the column sits *below* the header inside `.page`, so it is the 96rem page minus the print padding (3.5rem twice), the header, and the `g-sec` gap between them. If the padding in `tailwind.css` or the header's content changes, recompute it.
- **Print legibility is a hard constraint, and both pages are measured against it rather than eyeballed.** Two rules:
  - *Nothing below ~9pt.* At the 11px print root, `pt = px × 0.75`, so the `fontSize` comments in `tailwind.config.js` are the printed point sizes. 9pt is the practical floor for résumé body text and for OCR. `resume-print.html` sets a 12px root instead of 11px for exactly this reason — at 11px the shared scale lands body copy at 8.5pt.
  - *Nothing too light for a grayscale office printer.* Judge greys by ink coverage, `(1 − luminance) × 100`, not by how they look backlit: light greys are rendered as dither patterns, which go fuzzy at 9pt and break up in a 1px rule. The ATS page bottoms out at 57% (its rules); the styled page at 51%. Contact icons are `text-gray-400` on screen but `print:text-gray-700`, matching their own label's ink — they are `aria-hidden` decoration next to visible text, never the only carrier of meaning.
  - Re-check both with `node _review/print-audit.mjs <url>` (per-role pt sizes, ink coverage, margins, slack against the page bottom) and `node _review/print-extras.mjs <url>` (icon ink, section overlap, clipped or off-page text). Pipe the first through `node _review/fmt-audit.mjs` for a readable summary.
- **Copy edits are sized against the page budget before they are written, not after.** The summary sits high on the page, so one extra line there pushes every section below it down by a full line — about 15.5px against roughly 13px of spare. `node _review/ab-para.mjs <url> "candidate" ...` swaps candidates into the live print layout and reports the line count and resulting slack for each, so a rewrite can be sized in one pass instead of three edit-rebuild-remeasure rounds. Hold *line count*, not character count: capacity is around 124 characters per line, and an average taken over a wrap that already spilled understates it badly enough to mislead. The styled page is the binding constraint — Inter is wider per character than the ATS page's Arial, so a string that holds three lines there can still take four here.
- Keyword hyphens are protected against extraction damage. `pdftotext` — and the ATS parsers sharing its lineage — treat a hyphen at a line end as hyphenation and join the halves, so a wrap inside `cross-browser` extracts as `crossbrowser`. Terms that are keywords get `.nb` (`white-space: nowrap`) on the ATS page and `whitespace-nowrap` on the styled one. The wrap point moves with the measure, so protect the term, don't chase the break.
- `docs/build.css` is committed on purpose: GitHub Pages serves it directly and does not run a build step. Re-run `npm run build` after editing any markup or config.

## Credits

Based on the [resume template](https://github.com/Thomashighbaugh/resume) by Thomas Leon Highbaugh, itself derived from the Universal Resume Template. Licensed under the [MIT License](https://opensource.org/licenses/MIT).
