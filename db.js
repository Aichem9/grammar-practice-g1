// Supabase REST 저장 (실패 시 기기에 보관했다가 다시 보냄)
const DB = (() => {
  const { SUPABASE_URL, SUPABASE_KEY } = window.APP_CONFIG;
  const QKEY = 'gp_queue';
  const headers = {
    'apikey': SUPABASE_KEY,
    'Content-Type': 'application/json',
    'Prefer': 'return=minimal',
  };
  let listeners = [];
  const loadQ = () => { try { return JSON.parse(localStorage.getItem(QKEY)) || []; } catch { return []; } };
  const saveQ = q => localStorage.setItem(QKEY, JSON.stringify(q.slice(-500)));
  const emit = s => listeners.forEach(f => f(s));

  async function post(table, row) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, { method: 'POST', headers, body: JSON.stringify(row) });
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  }

  let flushing = false;
  async function flush() {
    if (flushing) return;
    flushing = true;
    let q = loadQ();
    while (q.length) {
      try { await post(q[0].table, q[0].row); q.shift(); saveQ(q); }
      catch (e) { console.warn('save failed', e); emit({ ok: false, pending: q.length }); flushing = false; return; }
    }
    flushing = false;
    emit({ ok: true, pending: 0 });
  }

  function insert(table, row) {
    const q = loadQ(); q.push({ table, row }); saveQ(q);
    emit({ ok: null, pending: q.length });
    flush();
  }

  async function rpc(fn, args) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
      method: 'POST', headers: { ...headers, Prefer: '' }, body: JSON.stringify(args),
    });
    const body = await res.json().catch(() => null);
    if (!res.ok) throw new Error((body && body.message) || res.status);
    return body;
  }

  window.addEventListener('online', flush);
  return { insert, flush, rpc, onStatus: f => listeners.push(f), pending: () => loadQ().length };
})();
