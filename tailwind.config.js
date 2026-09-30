const defaultTheme = require("tailwindcss/defaultTheme");
const plugin = require("tailwindcss/plugin");

module.exports = {
  content: ["./docs/**/*.html"],
  theme: {
    /* For Letter size */
    screens: {
      print: { raw: "print" },
      xsm: "500px",
      sm: "640px",
      md: "833px",
      lg: "1079.5px",
      xl: "1280px",
    },
    extend: {
      fontFamily: {
        /* Space Grotesk for headings — geometric, a little technical.
           Inter for body — high x-height and open apertures at small sizes. */
        display: ["Space Grotesk", ...defaultTheme.fontFamily.sans],
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
      },
      /* Root font-size is 11px (see tailwind.css), so 1rem = 11px.
         The `meta`…`name` keys are the résumé's actual type scale; the
         numeric keys below them are the original template's and are kept
         only so nothing outside index.html breaks. */
      fontSize: {
        /* 11px root means pt = px * 0.75, so the print sizes are the pt values
           below. ~9pt is the practical floor for printed résumé text and for
           OCR; the scale used to bottom out at 7.8pt (`meta`) and 8.5pt (body),
           which read fine backlit and thin on paper, so the whole lower half of
           the scale moved up one step and the leading below tightened to pay
           for it. `meta` now matches `body` outright — it was the smallest
           thing on the page despite being what a human skims for, and it stays
           subordinate by being grey and right-aligned instead. */
        meta: "1.1rem", //  12.1px / 9.1pt — dates, locations, secondary detail
        body: "1.1rem", //  12.1px / 9.1pt — paragraphs and bullets
        sec: "1.16rem", //  12.8px / 9.6pt — section headings (uppercase, tracked)
        item: "1.22rem", // 13.4px / 10.1pt — employer and project names
        title: "1.32rem", // 14.5px / 10.9pt — the role line under the name
        name: "2.6rem", //   28.6px / 21.5pt — the name itself
        sm2: "0.69rem",
        sm: "0.7rem",
        base: "0.75rem",
        md: "1.0625rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.85rem",
        "4xl": "2.25rem",
        "5xl": "2.65rem",
      },
      lineHeight: {
        name: "1.05",
        /* All three tightened from 1.34–1.38 when the type scale moved up to
           9pt+. Larger type on slightly tighter leading is the better trade on
           paper, and it is what keeps the page to one sheet. */
        snugish: "1.3",
        normal: "1.3",
        copy: "1.3", // as loose as the one-page budget allows for body copy
      },
      maxWidth: {
        /* US Letter is 8.5in wide = 816px at 96dpi = 74.18rem at the 11px print
           root. This was 72rem (792px), which is 24px short of the sheet — and
           because .page is print:mx-0 the shortfall all landed on the right, so
           the printed page had a 0.4in left margin and a 0.65in right one, and
           every line of copy was 24px narrower than it needed to be. */
        letter: "74.18rem",
      },
      /* Used by the section-heading rules (border-b-3) and the
         article dividers (border-b-1); neither exists by default. */
      borderWidth: {
        1: "1px",
        3: "3px",
      },
      /* Print root font-size is 11px, so 1rem = 11px.
         US Letter is 11in tall = 1056px at 96dpi = 96rem.

         `letter-col-full` is the height of the scrolling column, which sits
         *below* the header inside .page — so the budget subtracts the .page
         print padding (3.5rem + 3.5rem), the header (4.69rem as it currently
         sets), and the g-sec gap between them:

             96 - 7 - 4.69 - 0.9 = 83.41rem  ->  rounded down to 83.34

         which puts the bottom of the column a pixel inside the page's bottom
         margin. It was 89rem, i.e. 62px too tall, so the column hung off the
         sheet and the fit check it exists to provide was reading ~62px more
         room than the page actually has. Keep these in step: if the padding in
         tailwind.css or the header's content changes, this has to change too. */
      height: {
        letter: "96rem",
        "letter-col": "81.6875rem",
        "letter-col-full": "83.34rem",
      },
      spacing: {
        /* The résumé's vertical rhythm. Four distinct steps so that the gap
           itself signals grouping: sections read as further apart than the
           entries inside them, and entries further apart than their own lines.
           The absolute values are constrained by the one-page budget — the
           ratios between them are what does the work. The two innermost steps
           were trimmed (0.5 → 0.46, 0.28 → 0.24) to buy the ~13px the 9pt type
           scale needed; the four steps still differ, which is the point. */
        "g-sec": "0.9rem", //   9.9px — between top-level sections
        "g-head": "0.46rem", // 5.1px — section heading to its first entry
        "g-item": "0.46rem", // 5.1px — between entries in a section
        "g-line": "0.24rem", // 2.6px — between lines inside one entry
        0.5: "2px", // 2px
        1.5: "0.375rem", // 6px
        1.6: "0.4375rem", // 7px
        2.1: "0.5625rem", // 9px
        2.5: "10px", // 10px
        3.2: "0.8125rem", // 16px
        4.5: "1.125rem", // 8px
        11: "2.75rem", // 44px (once)
      },
      colors: {
        transparent: "transparent",
        current: "currentColor",

        black: "#000000",
        white: "#ffffff",

        gray: {
          50: "#F9F9F9",
          100: "#E7E7E7",
          200: "#C4C4C4",
          300: "#A0A0A0",
          400: "#7C7C7C",
          500: "#595959",
          600: "#494949",
          700: "#3A3A3A",
          800: "#2B2B2B",
          900: "#1B1B1B",
          950: "#141414",
        },
        /* One accent, used for section headings, the role line and links.
           Deep teal reads as considered rather than corporate-navy, and it
           still passes AA on white when printed in grayscale. */
        accent: {
          DEFAULT: "#155E75",
          600: "#0E7490",
          100: "#CFE3EA",
        },
      },
    },
  },

  plugins: [
    plugin(function ({ addBase, addUtilities, theme }) {
      addBase({
        body: {
          "-webkit-font-smoothing": "subpixel-antialiased",
        },
      });
      /**
       * Typography Utilities
       */
      const typographyUtils = {
        ".optimize-legibility": {
          "text-rendering": "optimizeLegibility",
        },
        ".ligatures": {
          "font-variant-ligatures": "common-ligatures",
          "font-feature-settings": "'liga' on, 'clig' on",
        },
        ".kerning": {
          "font-kerning": "normal",
          "font-feature-settings": "'kern' on",
        },
        ".small-caps": {
          "font-variant-caps": "small-caps",
          "font-feature-settings": "'smcp' on",
        },
        ".all-small-caps": {
          "font-variant-caps": "all-small-caps",
          "font-feature-settings": "'c2sc' on, 'smcp' on",
        },
        ".lining-nums": {
          "font-variant-numeric": "lining-nums",
          "font-feature-settings": "'lnum' on",
        },
        ".oldstyle-nums": {
          "font-variant-numeric": "oldstyle-nums",
          "font-feature-settings": "'onum' on",
        },
        ".proportional-nums": {
          "font-variant-numeric": "proportional-nums",
          "font-feature-settings": "'pnum' on",
        },
        ".tabular-nums": {
          "font-variant-numeric": "tabular-nums",
          "font-feature-settings": "'tnum' on",
        },
        ".slashed-zero": {
          "font-variant-numeric": "slashed-zero",
          "font-feature-settings": "'zero' on",
        },
        ".super": {
          "font-variant-position": "super",
          "font-feature-settings": "'sups' on",
        },
        ".sub": {
          "font-variant-position": "sub",
          "font-feature-settings": "'sub' on",
        },
        ".ordinal": {
          "font-variant-position": "ordinal",
          "font-feature-settings": "'ordn' on",
        },
        ".fractions": {
          "font-variant-numeric": "diagonal-fractions",
          "font-feature-settings": "'frac' on",
        },
        ".case-sensitive": {
          "text-transform": "uppercase",
          "font-feature-settings": "'case' on",
        },
        ".hyphens-manual": {
          hyphens: "manual",
        },
      };

      addUtilities(typographyUtils);

      /**
       * Project Specific Utilities
       */
      const projectSpecificUtils = {
        ".border-inset": {
          "box-shadow": `inset 0 0 0 1px ${theme("colors.gray.400")}`,
        },
      };

      addUtilities(projectSpecificUtils);

      /**
       * CSS Multi-Column Layout Utilities
       */
      const columnUtils = {
        ".col-count-1": {
          "column-count": "1",
        },
        ".col-count-2": {
          "column-count": "2",
        },
        ".col-count-3": {
          "column-count": "3",
        },
        ".col-gap-md": {
          "column-gap": "2.1875rem",
        },
        ".break-after-col": {
          "break-after": "column",
        },
        ".break-inside-avoid": {
          "break-inside": "avoid",
        },
        ".break-after-avoid": {
          "break-after": "avoid",
        },
        ".break-before-avoid": {
          "break-after": "avoid",
        },
        ".col-fill-auto": {
          "column-fill": "auto",
        },
        ".col-fill-balance": {
          "column-fill": "balance",
        },
      };

      addUtilities(columnUtils);
    }),
  ],
};
