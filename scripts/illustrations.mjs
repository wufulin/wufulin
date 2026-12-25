import { shine } from './svg.mjs';

const cloud = `<path d="M0 10h8V7h7V3h4V0h13v3h5v4h9v3h7v3H0Z"/>`;
function skyline() {
  const heights = [
    9, 16, 14, 19, 25, 9, 11, 16, 13, 17, 22, 27, 24, 28, 34, 46, 35, 25, 19, 23, 34, 25, 32, 19,
    12, 20, 29, 27, 16, 22,
  ];
  let s = '';
  for (const [i, h] of heights.entries()) {
    const x = 460 + i * 15;
    s += `<g transform="translate(${x} ${177 - h})"><path opacity="${i % 3 === 0 ? 0.25 : 0.16}" d="M0 0h12v${h}H0Z"/>${i % 2 ? `<path opacity=".25" d="M3 0v-3h6v3Z"/>` : ''}${Array.from({ length: Math.floor(h / 6) }, (_, j) => `<path d="M3 ${4 + j * 6}h2v2H3Zm5 0h2v2H8Z" opacity="${(i + j) % 4 === 0 ? 0.65 : 0.25}"/>`).join('')}</g>`;
  }
  return s;
}

export function skylineArt() {
  return `
 <defs>
 <linearGradient id="sunny" x2="0" y2="1"><stop stop-color="#ffc470"/><stop offset="1" stop-color="#ff9281"/></linearGradient>
 <clipPath id="river"><path d="M0 0h900v177H0Z"/></clipPath>
 </defs>
 <g fill="var(--blue)" shape-rendering="crispEdges">
 <g opacity=".26" class="cloud"> <g transform="translate(411 58) scale(.9)">${cloud}</g><g transform="translate(790 40) scale(.7)">${cloud}</g> <path d="M374 78h19v2h-19zM841 60h40v2h-40zM802 60h31v2h-31zM386 147h46v2h-46z"/></g>

 </g>
 <g clip-path="url(#river)">
 <circle cx="454" cy="181" r="41" fill="url(#sunny)"/>
 <circle cx="454" cy="181" r="47" stroke="#ffc17e" stroke-width="1" stroke-dasharray="2 4" fill="none"/>
 <g fill="var(--blue)">${skyline()}</g>
 <g stroke="var(--blue)" fill="none" stroke-width="1.6">
 <path d="M292 177q55-46 106 0m-91 0q43-40 85 0M280 172h127M322 172v-9m13 9v-14m13 14v-16m13 16v-13m13 13v-8" opacity=".63"/>
 <path d="M390 175h154m-150-4h39m54-8h38m-95 4h35M480 155h43M574 177v-39h13v39m-10-39v-5h7v5m-32 38v-14h17v14m24 0v-22h10v22" opacity=".6"/>
 <path d="M766 177v-40h14v40m-10-40v-4h6v4m-3-3v-9m16 52v-22h10v22M731 177v-20h14v20m117 0v-34h14v34m5 0v-18h11v18"/>
 <g transform="translate(823 0)"><path stroke-width="2.4" d="M-14 178Q5 124-11 83h22Q-6 123 14 178M-11 83h22v-6h-22zM0 77V43"/><path d="M-9 88L10 168M9 88L-10 168M-8 168L8 148M-8 147L9 166M-8 95L6 112M8 95L-6 112M-7 100H7M-5 118H5M-5 132H5M-9 153H9M-11 167H11M-3 75V62h6v13"/><circle cy="42" r="2.5" fill="#ff9a52" stroke="none"/></g>
 <path stroke-width="2" d="M607 176q50-27 117 0m-129-4h135" opacity=".7"/>
 </g>
 </g>
 <g fill="none" stroke-linecap="round">
 <path d="M0 177H900" stroke="var(--line)"/><path d="M0 177H110M280 177H900" stroke="var(--blue)" stroke-width="2"/>
 <path class="glint" d="M769 183h45m12 0h33m-63 6h38m-28 7h15m-40 0h15m-138-12h58m-77 6h32m19 0h47m-153-6h33m-122 1h58m-36 6h11m-148-6h28m-87-1h31" stroke="var(--blue)" stroke-width="2.3" opacity=".65"/>
 <path d="M416 183h39m5 0h35m-70 6h57m-46 6h36m-33 6h15" stroke="#ffa257" stroke-width="2.5"/>
 <path d="M459 124C488 127 556 113 558 87C560 62 522 83 549 96C574 108 610 83 633 69" stroke="var(--blue)" stroke-width="1.7" stroke-dasharray="4 6" opacity=".7"/>
 </g>
 ${shine(501, 53, 6)}${shine(760, 64, 7, '#f9aa52', 1)}${shine(584, 31, 4, 'var(--blue)', 1.8)}${shine(862, 100, 6, 'var(--blue)', 0.3)}${shine(393, 109, 4, '#ffae54', 1.4)}
 <path d="M455 99l6 2 5 6 3-7 7-3M485 86l5 2 4 4 3-6 6-2" stroke="var(--blue)" fill="none" stroke-width="1.8" stroke-linejoin="round"/>
 <g class="soar">
  <path d="M598 51 728 18 645 70Z" fill="#91b5ff"/>
  <path d="M645 70 728 18 648 97Z" fill="#3457ce"/>
  <path d="M648 97 671 85 652 76Z" fill="#233f9c"/>
  <path d="M652 76 728 18 687 107Z" fill="#5079f5"/>
 </g>
`;
}

export const flower =
  '<g transform="translate(14 6) scale(1.45)"><g transform="scale(1)" shape-rendering="crispEdges"><path fill="#f79c3f" d="M12 0h1v1H12ZM9 1h2v1H9ZM14 1h1v1H14ZM8 2h2v1H8ZM14 2h2v1H14ZM5 3h2v1H5ZM9 3h1v1H9ZM13 3h1v1H13ZM16 3h3v1H16ZM4 4h1v1H4ZM10 4h1v1H10ZM12 4h1v1H12ZM18 4h2v1H18ZM4 5h2v1H4ZM10 5h2v1H10ZM19 5h1v1H19ZM5 6h2v1H5ZM9 6h2v1H9ZM14 6h4v1H14ZM2 7h1v1H2ZM6 7h3v1H6ZM11 7h2v1H11ZM14 7h1v1H14ZM20 7h1v1H20ZM3 8h1v1H3ZM6 8h2v1H6ZM14 8h2v1H14ZM21 8h1v1H21ZM4 9h1v1H4ZM7 9h1v1H7ZM14 9h1v1H14ZM18 9h2v1H18ZM6 10h3v1H6ZM13 10h2v1H13ZM16 10h2v1H16ZM3 11h1v1H3ZM9 11h5v1H9ZM18 11h2v1H18ZM3 12h2v1H3ZM10 12h1v1H10ZM5 13h2v1H5ZM9 13h3v1H9ZM16 13h3v1H16ZM8 14h2v1H8ZM12 14h3v1H12ZM9 15h1v1H9ZM12 15h2v1H12ZM10 16h2v1H10Z"/><path fill="#ffca71" d="M11 1h3v1H11ZM10 2h1v1H10ZM12 2h2v1H12ZM7 3h2v1H7ZM10 3h3v1H10ZM14 3h2v1H14ZM5 4h5v1H5ZM11 4h1v1H11ZM13 4h5v1H13ZM6 5h4v1H6ZM12 5h7v1H12ZM7 6h2v1H7ZM11 6h3v1H11ZM3 7h3v1H3ZM15 7h4v1H15ZM4 8h2v1H4ZM11 8h1v1H11ZM16 8h4v1H16ZM5 9h2v1H5ZM9 9h2v1H9ZM12 9h2v1H12ZM15 9h3v1H15ZM10 10h3v1H10ZM15 10h1v1H15ZM4 11h5v1H4ZM14 11h4v1H14ZM5 12h5v1H5ZM11 12h9v1H11ZM7 13h2v1H7ZM12 13h4v1H12ZM10 14h2v1H10ZM10 15h2v1H10Z"/><path fill="#d35a32" d="M7 2h1v1H7ZM17 2h1v1H17ZM4 3h1v1H4ZM19 3h1v1H19ZM1 6h4v1H1ZM18 6h2v1H18ZM1 7h1v1H1ZM9 7h2v1H9ZM13 7h1v1H13ZM19 7h1v1H19ZM2 8h1v1H2ZM20 8h1v1H20ZM3 9h1v1H3ZM20 9h1v1H20ZM3 10h3v1H3ZM18 10h1v1H18ZM2 11h1v1H2ZM20 11h1v1H20ZM2 12h1v1H2ZM20 12h1v1H20ZM4 13h1v1H4ZM19 13h1v1H19ZM5 14h3v1H5ZM15 14h2v1H15ZM14 15h1v1H14ZM9 16h1v1H9ZM12 16h1v1H12Z"/><path fill="#345ddb" d="M11 2h1v1H11Z"/><path fill="#fffdf5" d="M8 8h2v1H8ZM12 8h2v1H12Z"/><path fill="#ffe7b2" d="M10 8h1v1H10ZM8 9h1v1H8ZM11 9h1v1H11ZM9 10h1v1H9Z"/></g></g>\n<path d="M30 32v7M29 38C19 28 18 31 12 32q6 8 17 6M32 37q4-10 14-8-4 8-14 8" fill="#598e77" stroke="#598e77"/>';

export const planet = `<g transform="rotate(-22 30 20)"><circle cx="30" cy="21" r="13" fill="#698cff"/><path d="M18 16q11 5 24 0m-22 13q10-5 21-2" stroke="#afceff" stroke-width="3" fill="none"/><path d="M17 18C-8 25 25 28 47 25S51 19 43 18" stroke="#f3a248" fill="none" stroke-width="2.4"/></g>${shine(49, 7, 4)}${shine(11, 32, 3, '#efa552', 0.8)}`;
export const moon = `<path d="M30 5a16 16 0 1 0 17 23A17 17 0 0 1 30 5" fill="#ffb651"/>${shine(43, 12, 7)}${shine(53, 20, 3.8, 'var(--blue)', 1)}${shine(11, 8, 3, '#fea452', 0.6)}`;

export const signature = `<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
<path d="M15 40C-4 28 61 14 97 17S156 29 183 4M83 20C59 34 36 85 22 87S34 64 64 55S123 48 108 42S45 49 30 53"/>
<path d="M62 71Q78 50 82 52Q85 53 74 64Q94 43 98 51L96 55Q93 59 109 52Q104 48 94 60T104 60L113 52Q93 76 123 52L117 63Q142 40 132 55T143 55L162 31 137 64C143 55 163 43 153 54L145 57Q149 71 164 54Q186 28 181 26T157 57Q152 69 171 54Q161 69 176 60L184 52 177 63Q202 42 193 55T213 55Q224 47 222 53" />
<path d="M175 47l2-2M78 78Q163 60 239 63" stroke-width="1.8"/>
</g>`;

export const plane = `${shine(20, 22, 6)}${shine(95, 13, 4, '#f5a456', 1)}<g transform="translate(36 4) rotate(-8 23 19)"><path fill="#a3c1ff" d="M1 8 49 1 22 35 18 21Z"/><path fill="#4e71ef" d="M1 8 49 1 18 21Z"/><path fill="#294aca" d="M18 21 49 1 21 25 22 35Z"/><path fill="#759afe" d="M49 1 31 36 21 25Z"/></g>`;

export const ridge = `<circle cx="720" cy="79" r="49" fill="#ffbe78"/><circle cx="720" cy="79" r="38" fill="#ff9b63"/><path stroke="#ebb9b4" stroke-width="3" d="M596 43h65m9 0h30m19 14h104M31 57h83m13 0h36M470 76h98"/><path fill="#cbd9fa" d="M0 77 80 37 168 64 261 34 357 75 429 57 507 86 588 51 665 78 796 42 900 71V126H0Z"/><path fill="#9dbaf6" d="M0 56 125 86 219 57 310 84 401 72 489 98 561 64 691 91 772 66 900 85V126H0Z"/><path fill="#6388d0" d="M0 91 77 76 193 99 314 85 400 110 542 82 638 108 714 94 785 102 900 62V126H0Z"/>
<g transform="translate(541 82)"><path fill="#fff0d4" d="M-10 1v-13h19V1Z"/><path fill="#db6544" d="M-14-11l13-11 14 11Z"/><path fill="#48609b" d="M-5 1v-8h4v8Z"/><path fill="#fcbe5a" d="M2-7h4v5H2Z"/></g>
<g fill="#355897">${[36, 53, 63, 76, 186, 195, 732, 741, 759, 777, 842, 869].map((x, i) => `<path transform="translate(${x} ${x < 100 ? 95 : x > 800 ? 81 : 107}) scale(${0.65 + (i % 3) * 0.24})" d="M-8-9l8-22 8 22H5l6 9H-11l6-9Z"/>`).join('')}<path d="M0 88 99 94 197 102 267 97 343 107 473 116 579 99 682 114 779 104 900 75V126H0Z"/></g>`;
