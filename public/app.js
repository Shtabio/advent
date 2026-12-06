import {collection, ornament} from './ornaments.js';
import {treeLayout} from './layout.js';

const select = (id) => document.getElementById(id);
const play = location.pathname.startsWith('/play');

function showTV() {
  select('tv').hidden = false;
  select('qr').src = '/qr.svg';
  const decorations = select('decorations');
  const shown = new Map();
  let first = true;
  let previousIds = null;

  function paint(entries) {
    const ids = entries.map(({id}) => id).join(',');
    if (ids === previousIds) return;

    const {slots, width} = treeLayout(entries.length);
    decorations.style.setProperty('--ornament-width', `${width}%`);
    const liveIds = new Set(entries.map(({id}) => id));
    for (const [id, node] of shown) {
      if (!liveIds.has(id)) { node.remove(); shown.delete(id); }
    }
    entries.forEach(({id, toy}, index) => {
      let node = shown.get(id);
      if (!node) {
        node = document.createElement('img');
        node.alt = '';
        node.className = first ? 'hanging' : 'hanging new';
        node.src = ornament(toy);
        decorations.append(node);
        shown.set(id, node);
      }
      const {left, top} = slots[index];
      node.style.left = `${left}%`;
      node.style.top = `${top}%`;
    });

    previousIds = ids;
    first = false;
  }

  async function refresh() {
    try {
      const response = await fetch('/api/tree', {cache: 'no-store', signal: AbortSignal.timeout(6000)});
      if (!response.ok) throw new Error('tree unavailable');
      paint((await response.json()).entries);
      select('tv-status').textContent = '';
    } catch {
      select('tv-status').textContent = 'Восстанавливаем связь…';
    } finally {
      setTimeout(refresh, 1200);
    }
  }
  refresh();
}

function showPhone() {
  document.body.classList.add('mobile');
  select('phone').hidden = false;
  const picker = select('picker');
  const status = select('phone-status');
  const buttons = [];

  function finish(id, focusLink = false) {
    select('chosen').src = ornament(id);
    select('picker-heading').hidden = true;
    picker.hidden = true;
    select('done').hidden = false;
    status.textContent = '';
    if (focusLink) select('done').querySelector('.continue').focus();
  }

  async function hang(id) {
    buttons.forEach((button) => { button.disabled = true; });
    status.textContent = 'Вешаем игрушку…';
    try {
      const response = await fetch('/api/hang', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({toy: id}), signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) throw new Error('hang failed');
      finish((await response.json()).toy, true);
    } catch {
      status.textContent = 'Связь прервалась. Коснитесь игрушки ещё раз.';
      buttons.forEach((button) => { button.disabled = false; });
    }
  }

  for (const [id, label] of collection) {
    const button = document.createElement('button');
    const icon = document.createElement('img');
    const name = document.createElement('span');
    button.type = 'button';
    button.className = 'toy';
    button.disabled = true;
    icon.className = 'toy-art';
    icon.src = ornament(id);
    icon.alt = '';
    name.className = 'toy-label';
    name.textContent = label;
    button.append(icon, name);
    button.addEventListener('click', () => hang(id));
    buttons.push(button);
    picker.append(button);
  }

  async function connect() {
    try {
      const result = await fetch('/api/me', {signal: AbortSignal.timeout(5000), cache: 'no-store'});
      if (!result.ok) throw new Error('session unavailable');
      const {toy} = await result.json();
      if (toy) { finish(toy); return; }
      status.textContent = '';
      buttons.forEach((button) => { button.disabled = false; });
    } catch {
      status.textContent = 'Подключаемся к ёлке…';
      setTimeout(connect, 1600);
    }
  }
  connect();
}

if (play) showPhone();
else showTV();
