// Dark theme: the colour scales are remapped so the existing utility classes
// (bg-white, text-stone-500, bg-indigo-50, ...) render as a calm dark UI.
// Low numbers = dark tinted surfaces, high numbers = light text.
const stone = { 50: '#1b2029', 100: '#222833', 200: '#2b313d', 300: '#3a4250', 400: '#727b8c', 500: '#8b93a3', 600: '#a3aab7', 700: '#c0c6d0', 800: '#d8dce3', 900: '#e8ebf0' };
const indigo = { 50: '#1b2037', 100: '#232a4a', 200: '#2f3863', 300: '#414c84', 400: '#8390ee', 500: '#8f9bf2', 600: '#9aa5f4', 700: '#aab3f6', 800: '#bdc4f8', 900: '#d4d9fb' };
const emerald = { 50: '#12241e', 100: '#163026', 200: '#1f4636', 500: '#3cc48f', 600: '#4cc994', 700: '#6dd5aa', 800: '#8fdfbe', 900: '#b5ebd4' };
const amber = { 50: '#262014', 100: '#342a14', 200: '#4f3d19', 400: '#d9a441', 700: '#e6b862', 800: '#efc97f', 900: '#f6dca8' };
const red = { 50: '#2a1719', 200: '#532a2d', 400: '#c75b5b', 600: '#ef8080', 700: '#f19595', 900: '#f7c6c6' };
const rose = { 50: '#2a1722', 200: '#50283c', 800: '#f0a8c4' };
module.exports = {
  content: [__dirname + '/../index.html'],
  theme: {
    extend: {
      colors: { stone, indigo, emerald, amber, red, rose, paper: '#0f1218', navy: { DEFAULT: '#e8ebf0', 600: '#d8dce3', 700: '#c0c6d0' } },
      // Solid fills that carry white text need mid-tone colours, not the light text shades.
      backgroundColor: {
        white: '#161a22',
        navy: { DEFAULT: '#4b5bd0', 600: '#5868d8', 700: '#3f4ec0' },
        indigo: { ...indigo, 600: '#4b5bd0' },
        emerald: { ...emerald, 600: '#24805c', 700: '#2b916a' },
        red: { ...red, 600: '#b5474a' },
      },
      borderColor: { navy: { DEFAULT: '#8390ee' }, emerald: { ...emerald, 500: '#2f9c72', 600: '#2f9c72' } },
      textColor: { amber: { ...amber, 200: '#f3d08e' } },
      accentColor: { indigo: { 600: '#6f7ee8' } },
    },
  },
};
