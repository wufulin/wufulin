import fs from 'node:fs';
import path from 'node:path';
import { contributions } from './contributions.mjs';

const USERNAME = process.env.GITHUB_USERNAME || 'wufulin';
const TOKEN = process.env.GITHUB_TOKEN;

if (!TOKEN) {
  console.error('Error: GITHUB_TOKEN environment variable is required.');
  process.exit(1);
}

const QUERY = `
query($login: String!) {
  user(login: $login) {
    name
    contributionsCollection {
      totalCommitContributions
      restrictedContributionsCount
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
    repositoriesContributedTo(first: 1, contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]) {
      totalCount
    }
    pullRequests(first: 1) { totalCount }
    issues(first: 1) { totalCount }
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
      totalCount
      nodes {
        stargazerCount
        languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
          edges {
            size
            node { name color }
          }
        }
      }
    }
  }
}
`;

async function fetchStats() {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    signal: AbortSignal.timeout(30000),
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      'Content-Type': 'application/json',
      'User-Agent': 'wufulin-profile-stats',
    },
    body: JSON.stringify({ query: QUERY, variables: { login: USERNAME } }),
  });

  if (!res.ok) {
    throw new Error(`GitHub GraphQL error: ${res.status} ${await res.text()}`);
  }
  const json = await res.json();
  if (json.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
  }

  const u = json.data.user;
  const totalStars = u.repositories.nodes.reduce((sum, r) => sum + r.stargazerCount, 0);
  const totalContributions = u.contributionsCollection.contributionCalendar.totalContributions;
  const totalPRs = u.pullRequests.totalCount;
  const totalIssues = u.issues.totalCount;
  const contributedTo = u.repositoriesContributedTo.totalCount;

  const langMap = new Map();
  for (const repo of u.repositories.nodes) {
    for (const edge of repo.languages.edges) {
      const name = edge.node.name;
      const cur = langMap.get(name) || { name, color: edge.node.color || '#8b949e', size: 0 };
      cur.size += edge.size;
      langMap.set(name, cur);
    }
  }

  const sortedLangs = [...langMap.values()].sort((a, b) => b.size - a.size).slice(0, 6);
  const totalLangBytes = sortedLangs.reduce((s, l) => s + l.size, 0) || 1;
  const topLangs = sortedLangs.map((l) => ({
    name: l.name,
    color: l.color,
    pct: (l.size / totalLangBytes) * 100,
  }));

  // Compute an activity rank score (0..100) for the ring
  const score = Math.min(
    98,
    Math.round(
      25 * Math.min(1, totalContributions / 500) +
        35 * Math.min(1, totalPRs / 200) +
        20 * Math.min(1, contributedTo / 20) +
        10 * Math.min(1, totalStars / 50) +
        10 * Math.min(1, totalIssues / 30)
    )
  );
  const grade = score >= 85 ? 'A+' : score >= 70 ? 'A' : score >= 55 ? 'B+' : 'B';

  return {
    calendar: u.contributionsCollection.contributionCalendar,
    name: u.name || USERNAME,
    totalStars,
    totalContributions,
    totalPRs,
    totalIssues,
    contributedTo,
    score,
    grade,
    topLangs,
  };
}

const FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const FONT_MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";

function fmtNum(n) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
}

function buildStatsSvg(stats, theme) {
  const c =
    theme === 'dark'
      ? {
          bg: '#0d1117',
          border: '#30363d',
          title: '#58a6ff',
          fg: '#e6edf3',
          muted: '#8b949e',
          icon: '#58a6ff',
          ringTrack: '#21262d',
          ringFill: '#58a6ff',
        }
      : {
          bg: '#ffffff',
          border: '#d0d7de',
          title: '#0969da',
          fg: '#1f2328',
          muted: '#57606a',
          icon: '#0969da',
          ringTrack: '#eaeef2',
          ringFill: '#0969da',
        };

  const rows = [
    {
      label: 'Total Stars Earned',
      value: fmtNum(stats.totalStars),
      icon: 'M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z',
    },
    {
      label: 'Contributions (1Y)',
      value: fmtNum(stats.totalContributions),
      icon: 'M10.5 7.75a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm1.43.75a4.002 4.002 0 0 1-7.86 0H.75a.75.75 0 1 1 0-1.5h3.32a4.002 4.002 0 0 1 7.86 0h3.32a.75.75 0 1 1 0 1.5Z',
    },
    {
      label: 'Total PRs',
      value: fmtNum(stats.totalPRs),
      icon: 'M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354Z',
    },
    {
      label: 'Total Issues',
      value: fmtNum(stats.totalIssues),
      icon: 'M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z',
    },
    {
      label: 'Contributed to',
      value: fmtNum(stats.contributedTo),
      icon: 'M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8Z',
    },
  ];

  const rowsMarkup = rows
    .map((r, idx) => {
      const y = 62 + idx * 25;
      return `
  <g transform="translate(24, ${y - 12})">
    <svg width="14" height="14" viewBox="0 0 16 16" fill="${c.icon}"><path d="${r.icon}"/></svg>
    <text x="24" y="11" fill="${c.muted}" font-family="${FONT_SANS}" font-size="12.5" font-weight="500">${r.label}:</text>
    <text x="228" y="11" text-anchor="end" fill="${c.fg}" font-family="${FONT_MONO}" font-size="13" font-weight="600">${r.value}</text>
  </g>`;
    })
    .join('');

  const r = 38;
  const circ = 2 * Math.PI * r;
  const dash = (circ * stats.score) / 100;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="196" viewBox="0 0 440 196" fill="none">
  <rect x="0.5" y="0.5" width="439" height="195" rx="8" fill="${c.bg}" stroke="${c.border}"/>
  <text x="24" y="34" fill="${c.title}" font-family="${FONT_SANS}" font-size="15.5" font-weight="600">Wu Fulin's GitHub Stats</text>
  ${rowsMarkup}
  <g transform="translate(352, 108)">
    <circle cx="0" cy="0" r="${r}" fill="none" stroke="${c.ringTrack}" stroke-width="6.5"/>
    <circle cx="0" cy="0" r="${r}" fill="none" stroke="${c.ringFill}" stroke-width="6.5" stroke-linecap="round"
      stroke-dasharray="${dash.toFixed(2)} ${circ.toFixed(2)}" transform="rotate(-90)"/>
    <text x="0" y="7" text-anchor="middle" fill="${c.fg}" font-family="${FONT_SANS}" font-size="23" font-weight="700">${stats.grade}</text>
  </g>
</svg>
`;
}

function buildTopLangsSvg(stats, theme) {
  const c =
    theme === 'dark'
      ? {
          bg: '#0d1117',
          border: '#30363d',
          title: '#58a6ff',
          fg: '#e6edf3',
          muted: '#8b949e',
        }
      : {
          bg: '#ffffff',
          border: '#d0d7de',
          title: '#0969da',
          fg: '#1f2328',
          muted: '#57606a',
        };

  const r = 46;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const segments = stats.topLangs
    .map((l) => {
      const len = (circ * l.pct) / 100;
      const seg = `<circle cx="0" cy="0" r="${r}" fill="none" stroke="${l.color}" stroke-width="14" stroke-dasharray="${Math.max(0, len - 1.2).toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90)"/>`;
      offset += len;
      return seg;
    })
    .join('\n    ');

  const legend = stats.topLangs
    .map((l, idx) => {
      const y = 62 + idx * 21.5;
      return `
  <g transform="translate(24, ${y - 10})">
    <circle cx="5" cy="6" r="4.5" fill="${l.color}"/>
    <text x="17" y="10" fill="${c.fg}" font-family="${FONT_SANS}" font-size="12.5" font-weight="500">${l.name}</text>
    <text x="168" y="10" text-anchor="end" fill="${c.muted}" font-family="${FONT_MONO}" font-size="11.5">${l.pct.toFixed(1)}%</text>
  </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="196" viewBox="0 0 380 196" fill="none">
  <rect x="0.5" y="0.5" width="379" height="195" rx="8" fill="${c.bg}" stroke="${c.border}"/>
  <text x="24" y="34" fill="${c.title}" font-family="${FONT_SANS}" font-size="15.5" font-weight="600">Most Used Languages</text>
  ${legend}
  <g transform="translate(292, 108)">
    ${segments}
    <text x="0" y="4" text-anchor="middle" fill="${c.muted}" font-family="${FONT_MONO}" font-size="11" font-weight="600">TOP ${stats.topLangs.length}</text>
  </g>
</svg>
`;
}

async function main() {
  const { calendar, ...stats } = await fetchStats();
  const wide = contributions(calendar, false);
  const mobile = contributions(calendar, true);
  const outDir = path.resolve(process.cwd(), 'assets');
  fs.mkdirSync(outDir, { recursive: true });

  fs.writeFileSync(path.join(outDir, 'contributions.svg'), wide);
  fs.writeFileSync(path.join(outDir, 'contributions-mobile.svg'), mobile);
  for (const theme of ['light', 'dark']) {
    fs.writeFileSync(path.join(outDir, `github-stats-${theme}.svg`), buildStatsSvg(stats, theme));
    fs.writeFileSync(path.join(outDir, `top-langs-${theme}.svg`), buildTopLangsSvg(stats, theme));
  }

  console.log('Updated GitHub Analytics SVGs in', outDir, stats);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
