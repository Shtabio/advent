// Original drawings inspired by painted and silvered glass tree ornaments.
const P = (d, fill, stroke = 'none', w = 1.5) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const E = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
const C = (x, y, r, color) => E(x, y, r, r, color);
const L = (d, color = '#fff2c6', w = 1.6) => P(d, 'none', color, w);
const paint = (color) => `url(#${color})`;
const reds = paint('ruby'), gold = paint('gold'), silver = paint('silver');
const blue = paint('blue'), leaf = paint('leaf'), pink = paint('pink');
const dark = '#432a34', cream = '#fff0d0';
const shine = (d) => L(d, '#fff5dbb8', 2);
const glint = (x, y) => L(`M${x-4} ${y}h8m-4-4v8`, '#fff3da', 1);
const star = 'M32 17 37 31 52 32 40 42 43 57 32 49 20 57 23 42 12 32 27 31Z';
const ball = 'M27 17h10v5c11 2 17 10 17 21 0 11-10 20-22 20S10 54 10 43c0-11 6-19 17-21Z';

const designs = {
  star: [P(star, gold), P('M32 17v22l20-7-12 10 3 15-11-18-12 18 3-15-11-10 20 7Z','#bf67355e'), L('M32 18v21L13 32m19 7-11 17m11-17 10 16m-10-16 18-7')],
  ball: [P(ball, reds), P('M12 37q20 13 40 0v9q-20 13-40 0Z','#fbd384'), L('m16 42 5 6 6-4 5 6 5-6 6 4 5-6','#9b3544'), shine('M20 31q3-4 8-5')],
  striped: [P(ball, blue), L('M24 25q-23 23 1 36m4-38q-12 18 0 38m6-38q12 18 0 38m6-36q23 23-1 36','#f6d098',2.2), glint(18,36)],
  reflector: [P(ball, pink), C(33,43,15,silver), C(33,43,11,reds), C(33,43,8,gold), L('M33 31v24M21 43h24m-20-8 16 16m0-16L25 51','#fff9de',1)],
  cone: [P('M30 17h4l2 5c20 4 21 18 9 31L32 64 19 53C7 40 8 26 28 22Z',gold), L('M16 33q8 6 16-2 8 8 16 2M17 42q8 6 15-1 7 7 15 1M22 51q5 4 10-1 5 5 10 1','#94512f',2.3), shine('M20 29q4-3 9-4')],
  icicle: [P('M29 17h6l6 9-5 17-4 21-4-21-5-17Z',silver), L('M25 29l13 7m-11 3 9 5m-6 3 4 4','#7b9da7',1.8), shine('M30 22l-3 6')],
  bell: [P('M29 17h6l1 5c13 3 10 14 15 23l4 4c-9 10-37 10-46 0l4-4c5-9 2-20 15-23Z',gold), E(32,50,21,5,'#8e4727'), C(32,52,5,gold), shine('M24 29q-5 6-5 13')],
  snow: [L('M32 19v42M14 30l36 21M14 51l36-21M26 23l6 6 6-6m-12 34 6-6 6 6M16 36l8-2-2-8m26 20-8 2 2 8M16 45l8 2-2 8m26-20-8-2 2-8','#c0d8dd',5.5), L('M32 19v42M14 30l36 21M14 51l36-21','#fff4d7',2)],
  bow: [P('M32 30C15 12 7 20 8 30c1 10 11 11 23 5L19 58l10-4 4-13 8 16 10 2-14-24c15 6 23 2 19-9-3-9-13-7-24 4Z',reds), C(32,33,5,gold), shine('M13 25q7-4 13 3m15 1q7-5 10-3')],
  candy: [P('m12 29 5 5c4-7 12-10 20-6l6-9 6 6-2 7 8 4-5 7-8-3c-3 11-14 16-23 9l-8 8-4-6 3-8-6-4Z',reds), P('m20 32 12-3-8 21-9-5Z',cream), P('m34 29 7 3-6 15-8 4Z',cream)],
  snowman: [C(32,47,15,silver), C(32,29,11,silver), P('M22 23v-5l19-1v6l4 3H20Z',blue), P('M22 36q11 6 20-1l4 5-4 7-4-6q-8 3-17-1Z',reds), C(29,29,1.3,dark), C(35,29,1.3,dark), P('m32 30 9 2-9 2Z','#e77d38'), C(31,47,1.5,dark), C(31,53,1.5,dark)],
  bear: [C(22,25,5.5,gold), C(42,25,5.5,gold), E(32,48,13,14,gold), C(32,33,13,gold), E(32,37,8,5,cream), C(27,31,1.5,dark), C(37,31,1.5,dark), C(32,35,2,dark), P('m23 43 9 3 9-3v7l-9-2-9 2Z',reds)],
  heart: [P('M32 27C18 12 4 28 13 44c4 7 13 13 19 17 6-4 15-10 19-17 9-16-5-32-19-17Z',reds), shine('M17 32q1-6 7-6'), L('M32 36v13m-7-6h14')],
  moon: [P('M37 18q-15 9-11 22 5 15 24 11c-8 12-23 15-33 6-12-10-8-31 6-37q8-4 14-2Z',gold), L('M15 42q-1 9 8 14','#fce5a4'), glint(43,32)],
  mitten: [P('M25 18h15v9c8 2 11 9 11 18 0 10-5 16-15 16-8 0-13-5-14-11-11-1-15-11-9-15 3-2 6 1 10 4Z',reds), P('M25 19h15v9H25Z',silver), L('M35 35v16m-7-12 14 8m0-8-14 8')],
  skate: [P('M20 24h18v16l10 4c6 4 3 12-3 12H17c-5 0-6-6-1-9Z',blue), L('M13 62h37l5-3m-33-4v7m21-7v7','#d8e6e5',3), L('M28 30h8m-8 5h8m-8 5h8')],
  bird: [P('M9 49l10-20 5 8c5-7 14-8 20-3-2-12 3-17 10-13 4 3 4 7 2 11l6 3-8 2c-2 14-17 24-31 17Z',blue), P('M22 42q12-8 24-2-8 13-23 10Z',gold), C(53,28,1.5,dark), shine('M31 43q5-2 10-1')],
  house: [P('M14 37 32 18 50 37v23H14Z',gold), P('M9 37 32 16 55 37l-5 4-18-16-18 16Z',reds), P('M20 43h10v9H20Zm17-3h7v10h-7ZM33 52h9v8h-9Z','#8a4637'), L('M25 43v9m-5-4h10M11 36l21-17 20 17')],
  deer: [P('M16 48c0-8 8-12 17-10l5-13 5-3 10 4 4 6-11 4-3 20-4 5-3-1 2-13-9 2-5 12h-4l2-13Z',gold), L('M42 25v-7l-4-4m4 8 5-5m1 8 4-7','#ffe1a0',2), C(49,28,1.3,dark), E(29,43,7,3,cream)],
  sled: [P('M10 33h39l5 8H12Z',reds), L('M19 41v12m23-12v12M8 53c0 3 3 5 7 5h34q8 0 9-9','#e7be79',3), L('M14 35h34')],
  rabbit: [E(26,27,5,12,silver), E(36,26,4.5,12,silver), E(32,49,13,13,silver), C(33,37,10,silver), C(30,35,1.2,dark), C(36,35,1.2,dark), C(33,39,1.5,'#af7180'), P('m23 44 10 3 9-3v6l-9-2-10 2Z',pink)],
  rocket: [P('M32 16c10 7 13 17 12 29l7 10-5 4-8-7H26l-8 7-5-4 7-10c-1-12 2-22 12-29Z',silver), P('M32 16q5 4 9 12H23q4-8 9-12Zm-12 29-7 10 5 4 8-7h12l8 7 5-4-7-10Z',reds), C(32,37,6,gold), C(32,37,4,blue)],
  cosmonaut: [
    P('M24 37q-8 0-10 8l-1 6 5 3 6-7v14h7l1-9 2 9h7V47l6 7 5-3-1-6q-2-8-11-8Z',silver),
    C(32,29,12,silver), E(32,29,8.5,6.8,blue),
    P('M24 39h16v6H24Z',reds), C(34,48,2.1,reds), shine('M26 29q2-4 6-4')
  ],
  goldfish: [
    P('M17 38q-6-3-11-11 0 10 4 15-3 6-3 12 7-4 11-9Z',reds),
    P('M20 33q4-12 14-9l7 9-8 2Z',gold),
    P('M15 42q11-17 26-9 10 4 15 10-6 7-14 10-16 7-27-11Z',gold),
    P('M30 43q-1 10-8 11 0-7 8-11Z',reds),
    C(46,40,2,dark), L('M36 37q5 6 0 12m-6-10q4 4 0 8m-6-7q3 3 0 5','#9d562d'), shine('M26 36q5-2 10-1')
  ],
  candle: [P('M26 35h13v23H26Z',silver), P('M14 54q18 5 36 0v5q-18 7-36 0Z',reds), P('M32 20c1 7 8 10 6 15-2 4-11 4-12-1-1-4 4-6 6-14Z',gold), L('M32 35v4','#945439')],
  clock: [C(32,41,20,gold), C(32,41,16,cream), L('M32 28v3m0 20v3m-13-13h3m20 0h3m-13 0 2-8m-2 8 6 2','#714044',2), glint(21,27)],
  corn: [P('M30 19q13-5 15 11l-1 15-12 18-14-13 2-19q2-9 10-12Z',gold), L('M24 29q9 5 18 0m-20 7q12 5 21 0m-22 7q10 5 22 0m-15-18-1 22m9-23-1 23','#af6534',1), P('M18 45q9 5 14 18l-12-8ZM32 63q2-13 15-22l-3 11Z',leaf)],
  mushroom: [P('M27 37h10l4 18q-1 7-9 7-8 0-9-7Z',silver), P('M12 39q6-20 20-20 15 0 20 20-15 11-40 0Z',reds), C(22,33,2,cream), C(28,27,2,cream), C(36,29,2.4,cream), C(43,35,2,cream), C(32,37,2,cream)],
  gift: [P('M13 32h38v25H13Z',blue), P('M10 27h44v8H10Z',blue), P('M29 27h6v30h-6Z',gold), L('M32 27q-19-2-11-9 4-2 11 9 5-12 10-9 9 6-10 9',cream,2)],
  cookie: [P('M32 21 47 28 54 42 47 57 32 64 17 57 10 42 17 28Z',gold), L('M32 28 43 33 47 42 43 52 32 57 21 52 17 42 21 33Z',cream,2), glint(32,42)],
  orange: [P(ball,gold), P('M32 24q9-14 18-8-2 10-18 8Z',leaf), shine('M20 32q3-4 8-5')],
  angel: [P('M31 32Q8 14 9 38q3 13 19 9-6 8-9 13h26l-9-13q16 4 19-9 1-24-22-6Z',silver), C(32,29,7,gold), E(32,19,7,2.5,gold), L('M31 43v12m-5-7h10')],
  nut: [P('M32 24q1 7 12 12c12 6 9 19-2 24-12 5-29-3-30-14-1-8 7-14 20-22Z',gold), P('M15 48q16 4 34 0c-2 10-7 14-17 14-10 0-16-5-17-14Z','#995337'), shine('M18 41q4-5 10-6')],
  sock: [P('M20 19h16v26q19-7 20 6c0 8-13 11-28 10l-8-6Z',reds), P('M20 19h16v10H20Z',silver), L('M24 36h8m-8 7h8','#fbd88c',2)]
};

export const collection = [
  ['ball','Красный шар'], ['striped','Ребристый шар'], ['reflector','Шар с фонариком'], ['star','Звезда'], ['bell','Колокольчик'],
  ['cone','Шишка'], ['icicle','Сосулька'], ['clock','Часы'], ['rocket','Ракета'], ['corn','Кукуруза'],
  ['mushroom','Грибок'], ['snowman','Снеговик'], ['bear','Медвежонок'], ['rabbit','Зайчик'], ['bird','Птичка'],
  ['deer','Оленёнок'], ['house','Домик'], ['skate','Конёк'], ['sled','Санки'], ['mitten','Варежка'],
  ['candy','Карамель'], ['heart','Сердечко'], ['moon','Месяц'], ['candle','Свеча'], ['snow','Снежинка'],
  ['cosmonaut','Космонавт'], ['goldfish','Золотая рыбка']
];

const colors = {
  ruby: ['#ffbdaf','#e15a53','#a02e43','#651d38'],
  gold: ['#fff0ac','#f1b65f','#bf713a','#854b31'],
  silver: ['#fffaf1','#d6e1d9','#9eb9bd','#5b7a89'],
  blue: ['#e4f3e7','#87c9d1','#438dba','#315478'],
  leaf: ['#e1e9ad','#9fb86b','#5b8047','#354f3e'],
  pink: ['#ffeadb','#efacad','#c76587','#842c5a']
};
const gradients = Object.entries(colors).map(([id,[a,b,c,d]]) =>
  `<radialGradient id="${id}" cx="30%" cy="20%" r="90%"><stop stop-color="${a}"/><stop offset=".27" stop-color="${b}"/><stop offset=".69" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient>`
).join('');
const hanger = L('M30 15c-5-6-2-10 2-10s7 4 2 10','#e5c181',1.6) + P('M27 14h10v7H27Z','#d4ad70') + L('M29 15v4m3-4v4m3-4v4','#785437',.8);
// The cap meets the painted body at these coordinates in the 64 × 68 viewBox.
// Most round ornaments have their neck at the shared default position.
const suspension = {
  bow: [32, 29], candy: [43, 21], bear: [32, 21], heart: [32, 28],
  skate: [28, 25], bird: [31, 34], house: [32, 17], deer: [44, 24],
  sled: [32, 34], rabbit: [36, 16], rocket: [32, 17], candle: [32, 22],
  clock: [32, 22], mushroom: [32, 20], gift: [32, 27], cookie: [32, 22],
  nut: [32, 26], sock: [28, 20], goldfish: [32, 25]
};
const urls = new Map();

export function ornament(id) {
  if (!urls.has(id)) {
    const design = id === 'sledge' ? 'sled' : id;
    const body = designs[design] ?? designs.ball;
    const [x, y] = suspension[design] ?? [32, 18];
    const cap = `<g transform="translate(${x - 32} ${y - 19})">${hanger}</g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 68"><defs>${gradients}</defs><g stroke-linecap="round" stroke-linejoin="round">${cap}${body.join('')}</g></svg>`;
    urls.set(id, 'data:image/svg+xml,' + encodeURIComponent(svg));
  }
  return urls.get(id);
}
