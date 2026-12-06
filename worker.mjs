function d1Store(db) {
  const choice = (guest) => db.prepare('SELECT toy FROM ornaments WHERE guest = ?').bind(guest);
  return {
    async entries() {
      const {results} = await db.prepare('SELECT id, toy FROM ornaments ORDER BY id').all();
      return results;
    },
    async toy(guest) {
      return (await choice(guest).first())?.toy ?? null;
    },
    async hang(guest, toy) {
      const [, result] = await db.batch([
        db.prepare('INSERT INTO ornaments (guest, toy) VALUES (?, ?) ON CONFLICT(guest) DO NOTHING').bind(guest, toy),
        choice(guest)
      ]);
      return result.results[0].toy;
    }
  };
}

export default {
  fetch(request, env) {
    return route(request, d1Store(env.DB), assets);
  }
};
