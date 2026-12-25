export function svg(width, height, title, artwork, extraStyles = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>${title}</title>
<style>
  :root { --ink:#192334; --muted:#596579; --blue:#3c61ee; --line:#bcc8db; }
  @media (prefers-color-scheme: dark) {
    :root { --ink:#edf1fa; --muted:#a9b8d0; --blue:#86a5ff; --line:#48546c; }
  }
  text { fill:var(--ink); font-family:Georgia,"Times New Roman","Songti SC",STSong,"Noto Serif CJK SC",serif; }
  .note { fill:var(--muted); font-style:italic; }
  .blue { fill:var(--blue); }
  .zh { font-family:"Songti SC",STSong,"Noto Serif CJK SC",serif; }
  @media (prefers-reduced-motion: no-preference) {
    @keyframes twinkle { 50% { opacity:.25 } }
    .shine { animation:twinkle 3.3s ease-in-out infinite; }
  }
${extraStyles}
</style>
${artwork}
</svg>
`;
}

export function shine(x, y, r, fill = 'var(--blue)', delay = 0) {
  return `<path class="shine" style="animation-delay:-${delay}s" d="M${x} ${y - r}q0 ${r} ${r} ${r}q-${r} 0 -${r} ${r}q0 -${r} -${r} -${r}q${r} 0 ${r} -${r}" fill="${fill}"/>`;
}

export function escapeXml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
