import { svg, shine } from './svg.mjs';

const month = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });

// Use the calendar's actual weeks, including the partial weeks at either end.
export function contributions({ weeks, totalContributions }, mobile) {
  const totals = weeks.map(({ contributionDays }) =>
    contributionDays.reduce((sum, day) => sum + day.contributionCount, 0),
  );
  if (
    totals.length < 2 ||
    !totals.every((n) => Number.isSafeInteger(n) && n >= 0) ||
    totals.reduce((a, b) => a + b, 0) !== totalContributions
  ) {
    throw new Error('Incomplete GitHub contribution calendar');
  }

  const peak = Math.max(1, ...totals);
  const points = totals.map((n, i) => ({
    x: Math.round(3 + (i * 894) / (totals.length - 1)),
    y: Math.round(154 - (n * 113) / peak),
  }));
  const curve = points
    .map(({ x, y }, i) => {
      if (i === 0) return `M${x} ${y}`;
      const prev = points[i - 1];
      const mid = Math.round((prev.x + x) / 2);
      return `C${mid} ${prev.y} ${mid} ${y} ${x} ${y}`;
    })
    .join('');
  const stars = points
    .filter(
      ({ y }, i) => y < 154 && y < (points[i - 1]?.y ?? 155) && y <= (points[i + 1]?.y ?? 155),
    )
    .sort((a, b) => a.y - b.y)
    .slice(0, 3);

  const months = new Map();
  for (const [i, week] of weeks.entries()) {
    for (const day of week.contributionDays) {
      const key = day.date.slice(0, 7);
      if (!months.has(key)) months.set(key, []);
      months.get(key).push(points[i].x);
    }
  }
  const labels = [...months].slice(-12).map(([key, xs], i) => {
    if (mobile && i % 2 === 0) return '';
    const x = Math.max(30, Math.min(865, Math.round((xs[0] + xs.at(-1)) / 2)));
    return `<text class="note" x="${x}" y="${mobile ? 196 : 186}" text-anchor="middle" font-size="${mobile ? 29 : 17}">${month.format(new Date(key + '-01'))}</text>`;
  });
  const title = `过去一年每周的 GitHub 贡献，合计 ${totalContributions} 次`;
  return svg(
    900,
    mobile ? 255 : 198,
    title,
    `
<defs>
  <linearGradient id="plot" x1="0" y1="0" x2="0" y2="1">
    <stop stop-color="var(--blue)"/><stop offset="1" stop-color="var(--blue)" stop-opacity=".12"/>
  </linearGradient>
  <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse">
    <path d="M0 0h4" stroke="var(--blue)" opacity=".33" stroke-width="1.5"/>
  </pattern>
  <path id="area" d="${curve}V161H3Z"/>
</defs>
<g transform="scale(${mobile ? 1.8 : 1})">
  <text y="27" font-size="20"><tspan font-size="27">${totalContributions}</tspan> 次贡献 <tspan class="blue">·</tspan> <tspan class="note" font-size="17">contributions on GitHub</tspan></text>
</g>
<g transform="translate(0 ${mobile ? 48 : 0})">
  <use href="#area" fill="url(#plot)"/><use href="#area" fill="url(#hatch)"/>
  <path d="${curve}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linecap="round"/>
  ${stars.map(({ x, y }, i) => shine(x, y - 14, 8 - i, 'var(--blue)', i * 0.64)).join('')}
  <path d="M3 161h894" stroke="var(--blue)" opacity=".55"/>
  ${labels.filter(Boolean).join('\n  ')}
</g>`,
  );
}
