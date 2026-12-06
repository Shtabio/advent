import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {networkInterfaces} from 'node:os';
import {DatabaseSync} from 'node:sqlite';
import {route} from './router.mjs';

const port = Number(process.env.PORT ?? 8788);
const bind = process.env.BIND ?? '0.0.0.0';
const assets = Object.fromEntries([
  ['/', 'index.html'], ['/style.css','style.css'], ['/app.js','app.js'],
  ['/ornaments.js','ornaments.js'], ['/layout.js','layout.js'],
  ['/tree.webp','tree.webp'], ['/winter-background.webp','winter-background.webp'], ['/ded-moroz.webp','ded-moroz.webp']
].map(([path, file]) => [path, readFileSync(new URL(`./public/${file}`, import.meta.url))]));
const database = new DatabaseSync(process.env.TREE_DB ?? new URL('./tree.sqlite', import.meta.url));
database.exec(readFileSync(new URL('./drizzle/0000_tree.sql', import.meta.url), 'utf8'));
const ornaments = database.prepare('SELECT id, toy FROM ornaments ORDER BY id');
const lookup = database.prepare('SELECT toy FROM ornaments WHERE guest = ?');
const insert = database.prepare('INSERT INTO ornaments (guest, toy) SELECT ?, ? WHERE NOT EXISTS (SELECT 1 FROM ornaments WHERE guest = ?)');
const store = {
  entries: () => ornaments.all(),
  toy: (guest) => lookup.get(guest)?.toy ?? null,
  hang(guest, toy) {
    insert.run(guest, toy, guest);
    return lookup.get(guest).toy;
  }
};

const addresses = Object.values(networkInterfaces()).flat().filter((entry) => entry.family === 'IPv4' && !entry.internal);
const lanUrl = addresses.length ? `http://${addresses[0].address}:${port}` : null;
const server = createServer(async (incoming, outgoing) => {
  try {
    const chunks = [];
    let length = 0;
    for await (const chunk of incoming) {
      length += chunk.length;
      if (length > 4096) { outgoing.writeHead(413).end(); return; }
      chunks.push(chunk);
    }
    const origin = `http://${incoming.headers.host}`;
    const request = new Request(new URL(incoming.url, origin), {
      method: incoming.method, headers: incoming.headers,
      body: chunks.length ? Buffer.concat(chunks) : undefined
    });
    const response = await route(request, store, assets, process.env.TREE_ORIGIN || (bind === '0.0.0.0' ? lanUrl : null));
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error(error.message);
    if (!outgoing.headersSent) outgoing.writeHead(500);
    outgoing.end('Server error');
  }
});
server.listen(port, bind, () => {
  console.log(`Экран ТВ: http://localhost:${port}/`);
  if (lanUrl && bind === '0.0.0.0') console.log(`Телефон в той же сети: ${process.env.TREE_ORIGIN || lanUrl}/play`);
});
