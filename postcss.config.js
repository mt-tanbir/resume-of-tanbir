/**
 * Tailwind CSS v4 uses the dedicated `@tailwindcss/postcss` plugin, which also
 * handles @import inlining and vendor prefixing — so postcss-import and
 * autoprefixer are no longer needed. Unused-class removal is built in, which
 * replaces the old purgecss step.
 */
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
    ...(process.env.NODE_ENV === "build" ? { cssnano: {} } : {}),
  },
};
