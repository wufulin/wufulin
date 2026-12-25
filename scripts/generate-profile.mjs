import { writeFileSync } from 'node:fs';
import { escapeXml, shine, svg } from './svg.mjs';
import { flower, moon, plane, planet, ridge, signature, skylineArt } from './illustrations.mjs';

const site = 'https://wufulin.github.io';
const github = 'https://github.com/wufulin';
const projects = [
  {
    name: 'Flyn',
    leader: 68,
    tag: 'Swift',
    url: github + '/Flyn',
    zh: '在 Mac 上并排对照 iPhone 和 Android 的画面。',
    en: 'Compare iOS and Android side by side on a Mac.',
  },
  {
    name: 'esp32-iphone',
    leader: 181,
    tag: 'Hardware',
    url: site + '/#esp32-iphone',
    zh: '让一块小小的 ESP32 变成 iPhone 的蓝牙鼠标。',
    en: 'Turn an ESP32 into a Bluetooth mouse for an iPhone.',
  },
  {
    name: 'Karto',
    leader: 85,
    tag: 'Swift',
    url: github + '/Karto',
    zh: '为四个平台打包应用，换设备也能接着玩。',
    en: 'Package apps and move saves|across four platforms.',
  },
  {
    name: 'Fluffyland',
    leader: 146,
    tag: 'Three.js',
    url: github + '/peek-and-claw',
    zh: '歪一歪头，就能看清爪子离玩偶还有多远。',
    en: 'Lean to peek around the prizes in a|glasses-free 3D claw machine.',
  },
];

// The desktop sidebar leaves a narrow README column on small tablets.
const narrow = '(max-width: 640px), (min-width: 768px) and (max-width: 940px)';
function picture(name, alt, url, ext = 'svg') {
  const dark = name === 'guangzhou';
  const src = (size, theme = 'light') => `./assets/${name}${dark ? '-' + theme : ''}${size}.${ext}`;
  const source = (media, file) => `<source media="${media}" srcset="${file}">`;
  const sources = [];
  for (const size of ['-mobile', '']) {
    const media = size ? narrow : '';
    if (dark) {
      const cond = '(prefers-color-scheme: dark)';
      const query = media
        ? media
            .split(', ')
            .map((q) => q + ' and ' + cond)
            .join(', ')
        : cond;
      sources.push(source(query, src(size, 'dark')));
    }
    if (media) sources.push(source(media, src(size)));
  }
  const image = `<picture>${sources.join('')}<img src="${src('')}" alt="${escapeXml(alt)}" width="100%"></picture>`;
  return url ? `<a href="${url}">${image}</a>` : image;
}

function pair(name, title, render, url) {
  for (const mobile of [false, true]) {
    const width = mobile ? 420 : 900;
    const { height, body, styles } = render(width, mobile);
    writeFileSync(
      `assets/${name}${mobile ? '-mobile' : ''}.svg`,
      svg(width, height, escapeXml(title), body, styles),
    );
  }
  return picture(name, title, url);
}

function arrow(x, y) {
  return `<path transform="translate(${x} ${y})" d="M1 13 13 1M3 1h10v10" stroke="var(--blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
}

function flight(_width, mobile) {
  return {
    height: mobile ? 250 : 236,
    body: `<g transform="${mobile ? 'translate(-206 102) scale(.695)' : 'translate(0 22)'}">${skylineArt()}</g>
<g transform="${mobile ? 'translate(2 23) scale(.91)' : 'translate(3 59)'}">
  <text y="31" font-size="32" font-style="italic" letter-spacing="-.8">What if I built…?</text>
  ${shine(239, 24, 9)}${shine(248, 15, 4, '#f8ab4c', 1)}
  <text class="zh" y="66" font-size="18.5">能不能在一台 Mac 上，同时看十几台手机？</text>
  <path transform="translate(0 83) scale(.9)" d="M2 10L22 2 14 22 11 13 2 10ZM11 13 22 2" fill="none" stroke="var(--blue)" stroke-width="1.8" stroke-linejoin="round"/>
  <text class="blue" x="29" y="100" font-size="18" font-weight="600">Flyn · 试试原型</text>${arrow(169, 86)}
</g>`,
    styles: `@media (prefers-reduced-motion: no-preference) {
    @keyframes bob { 50% { transform:translate(2px,-4px) } }
    @keyframes glint { 50% { transform:translateX(-6px); opacity:.4 } }
    @keyframes drift { 50% { transform:translateX(-16px) } }
    .soar { animation:bob 4.6s ease-in-out infinite }
    .cloud { animation:drift 14s ease-in-out infinite }
    .glint { animation:glint 4.5s ease-in-out infinite }
  }`,
  };
}

function chapter(id, zh, en, motif) {
  return pair(id, zh + ' · ' + en, (width, mobile) => {
    const textStart = (mobile ? 24 : 27) * zh.length + 16;
    const start = textStart + (mobile ? 121 : 138);
    return {
      height: mobile ? 66 : 86,
      body: `<defs><pattern id="wave" width="42" height="10" patternUnits="userSpaceOnUse">
  <path d="M0 5Q5 0 10.5 5T21 5T31.5 5T42 5" stroke="var(--blue)" stroke-width="1.5" fill="none"/>
</pattern></defs>
<g transform="translate(0 ${mobile ? 37 : 47})">
  <text class="zh" y="7" font-size="${mobile ? 21 : 24}" font-weight="700" letter-spacing="3">${zh}</text>
  <text class="note" x="${textStart}" y="6" font-size="${mobile ? 17 : 19}">${en}</text>
  <rect x="${start}" transform="translate(0 -5)" width="${width - start - (mobile ? 40 : 58)}" height="10" fill="url(#wave)"/>
  <g transform="${mobile ? 'translate(378 -15) scale(.7)' : 'translate(840 -21)'}">${motif}</g>
</g>`,
    };
  });
}

function project(p, i) {
  const description = p.name + ' · ' + p.zh + ' ' + p.en.replaceAll('|', ' ');
  return pair(
    'work-' + p.name.toLowerCase(),
    description,
    (width, mobile) => {
      const lines = mobile ? p.en.split('|') : [p.en.replaceAll('|', ' ')];
      const left = mobile ? 33 : 45;
      const start = left + (mobile ? Math.round(p.leader * 0.9) : p.leader);
      const end = width - (p.tag === 'Hardware' ? 122 : 100);
      return {
        height: (mobile ? 96 : 104) + (lines.length - 1) * 21,
        body: `<text x="1" y="29" class="blue" font-size="17" font-style="italic">${String(i + 1).padStart(2, '0')}.</text>
<text x="${left}" y="30" font-weight="bold" font-size="${mobile ? 22 : 25}">${escapeXml(p.name)}</text>
<path d="M${start} 24H${end}" stroke="var(--muted)" stroke-width="2" stroke-dasharray=".1 7" stroke-linecap="round" opacity=".7"/>
<text class="note" x="${width - 25}" y="29" text-anchor="end" font-size="17">${escapeXml(p.tag)}</text>${arrow(width - 16, 16)}
<text class="zh" x="${left}" y="60" font-size="${mobile ? 17 : 18}">${escapeXml(p.zh)}</text>
${lines.map((line, n) => `<text class="note" x="${left}" y="${83 + n * 21}" font-size="${mobile ? 16 : 17}">${escapeXml(line)}</text>`).join('\n')}`,
      };
    },
    p.url,
  );
}

function closing(width, mobile) {
  return {
    height: mobile ? 183 : 222,
    body: `<text class="zh" y="21" font-size="${mobile ? 14 : 17}">写代码的日子，都记在这里。</text>
<text class="blue" x="${width - 22}" y="21" font-style="italic" text-anchor="end" font-size="${mobile ? 15 : 18}">Read the journal</text>${arrow(width - 15, 8)}
<g transform="translate(${width / 2} ${mobile ? 51 : 65}) scale(${mobile ? 0.83 : 1})">
  <g class="tiny"><g transform="translate(-54 0) scale(.9)">${plane}</g></g>
  <text class="zh" y="67" font-size="19" font-weight="600" letter-spacing="3.8" text-anchor="middle">保持好奇，下一站见。</text>
  <g transform="translate(-111 72) scale(.89)" color="var(--ink)">${signature}</g>
</g>`,
    styles: `@media (prefers-reduced-motion: no-preference) {
    @keyframes bob { 50% { transform:translate(2px,-4px) } }
    .tiny { animation:bob 4.6s ease-in-out infinite }
  }`,
  };
}

const blocks = [
  picture(
    'guangzhou',
    'Franklin · Wu Fulin — AI 开发者，终身极客，永远好奇。I build AI agents and the tools they use. · wufulin.github.io',
    site + '/',
    'webp',
  ),
  pair(
    'flight',
    'What if I built…? 能不能在一台 Mac 上，同时看十几台手机？Flyn · 试试原型',
    flight,
    site + '/#flyn',
  ),
  chapter('work', '一些作品', 'selected work', flower),
  ...projects.map(project),
  chapter('year', '这一年', 'the past year', planet),
  picture(
    'contributions',
    '过去一年每周的 GitHub 贡献 · Weekly contributions on GitHub',
    github + '?tab=overview',
  ),
  chapter('notes', '夜航手记', 'night flight', moon),
  picture(
    'journal',
    '夜航手记 · 橘猫和机器人乘着纸飞机飞过广州。Night Flight, my illustrated journal.',
    site + '/blog/',
    'webp',
  ),
  pair(
    'signature',
    '写代码的日子，都记在这里。Read the journal · 保持好奇，下一站见。Franklin',
    closing,
    site + '/blog/',
  ),
];

writeFileSync('assets/ridge.svg', svg(900, 126, '暮色里的小屋', ridge));
writeFileSync(
  'README.md',
  `<!-- Generated by scripts/generate-profile.mjs -->
<p>
  ${blocks.join('\n  ')}
</p>

<p align="center">
  <em><a href="https://x.com/SoIBuiltIt">@SoIBuiltIt</a>　·　<a href="mailto:wufulinit@gmail.com">Email</a>　·　<a href="${site}/about/">About me</a></em>
</p>

<img src="./assets/ridge.svg" alt="" width="100%">
`,
);
