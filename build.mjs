import {mkdirSync, readFileSync, writeFileSync, copyFileSync} from 'node:fs';

const read = (file) => readFileSync(new URL(file, import.meta.url), 'utf8');
const target = (path) => new URL(path, import.meta.url);
const assets = {
  '/': read('./public/index.html'),
  '/style.css': read('./public/style.css'),
  '/app.js': read('./public/app.js'),
  '/ornaments.js': read('./public/ornaments.js'),
  '/layout.js': read('./public/layout.js')
};
const imageSources = ['tree.webp', 'winter-background.webp', 'ded-moroz.webp'].map((file) => {
  const image = readFileSync(target(`./public/${file}`)).toString('base64');
  return `assets[${JSON.stringify('/' + file)}] = Uint8Array.from(atob(${JSON.stringify(image)}), character => character.charCodeAt(0));`;
});
mkdirSync(target('./dist/server/'), {recursive: true});
mkdirSync(target('./dist/.openai/'), {recursive: true});
const source = [
  `const assets = ${JSON.stringify(assets)};`,
  ...imageSources,
  read('./qr.mjs').replace('export function ', 'function '),
  read('./router.mjs').replace(/^import[^\n]*\n/, '').replace('export async function ', 'async function '),
  read('./worker.mjs')
];
writeFileSync(target('./dist/server/index.js'), source.join('\n\n'));
copyFileSync(target('./.openai/hosting.json'), target('./dist/.openai/hosting.json'));
