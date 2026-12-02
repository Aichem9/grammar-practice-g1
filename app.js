// ───────── 공통 ─────────
const $app = document.getElementById('app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
};

let student = store.get('gp_name', '');
const wrongKey = () => `gp_wrong_${student}`;
const statKey = () => `gp_stats_${student}`;
const getWrong = () => store.get(wrongKey(), {});
const getStats = () => store.get(statKey(), {});

const SESSION_SIZE = 10;
const FIX_CATS = ['전체', '어법-that절', '어법-주어 수일치', '어법-to부정사', '어법-동명사', '글 속 오류'];
let fixCat = '전체';

// ───────── 저장 상태 표시 ─────────
const $save = document.getElementById('saveStatus');
DB.onStatus(s => {
  $save.className = 'save ' + (s.ok === true ? 'ok' : s.ok === false ? 'fail' : 'wait');
  $save.title = s.ok === true ? '결과가 저장되었다' : s.ok === false ? `저장 대기 ${s.pending}건 (인터넷 연결 시 자동 전송)` : '저장 중…';
});
if (DB.pending()) DB.flush();

document.getElementById('homeBtn').onclick = () => { if (!session || confirm('연습을 그만두고 처음 화면으로 갈까요?')) { session = null; renderHome(); } };

function renderWho() {
  document.getElementById('whoami').innerHTML = student ? `${esc(student)} <a href="#" id="logout">바꾸기</a>` : '';
  const lo = document.getElementById('logout');
  if (lo) lo.onclick = e => { e.preventDefault(); student = ''; store.set('gp_name', ''); session = null; renderLogin(); };
}

// ───────── 로그인 ─────────
function renderLogin() {
  renderWho();
  $app.innerHTML = `
    <div class="login card">
      <h1>👋 반가워요!</h1>
      <p class="lead">이름을 입력하면 연습 기록이 저장돼요.</p>
      <input id="nameIn" maxlength="20" placeholder="이름 (예: 노수은)" autocomplete="off">
      <button class="btn wide" id="go">시작하기</button>
    </div>`;
  const inp = document.getElementById('nameIn');
  const go = () => {
    const v = inp.value.trim();
    if (!v) { inp.focus(); return; }
    student = v; store.set('gp_name', v); renderHome();
  };
  document.getElementById('go').onclick = go;
  inp.onkeydown = e => { if (e.key === 'Enter') go(); };
  inp.focus();
}

// ───────── 홈 ─────────
function poolFor(mode) {
  const all = Object.values(BANK);
  if (mode === 'fix') return all.filter(i => i.mode === 'fix' && (fixCat === '전체' || i.cat === fixCat));
  if (mode === 'review') return Object.keys(getWrong()).map(id => BANK[id]).filter(Boolean);
  if (mode === 'exam') return all;
  return all.filter(i => i.mode === mode);
}

function renderHome() {
  if (!student) return renderLogin();
  renderWho();
  const stats = getStats();
  const wrongN = Object.keys(getWrong()).length;
  const card = key => {
    const m = MODES[key]; const st = stats[key] || { n: 0, c: 0 };
    const rate = st.n ? Math.round(st.c / st.n * 100) : 0;
    const count = key === 'review' ? `${wrongN}문항 남음` : key === 'exam' ? '20문항' : `${Object.values(BANK).filter(i => i.mode === key).length}문항`;
    return `<button class="mode" data-mode="${key}" ${key === 'review' && !wrongN ? 'disabled' : ''}>
      <div class="ic">${m.icon}</div><b>${m.title}</b><span>${m.desc}</span>
      <div class="meta"><span>${count}</span><span>${st.n ? `정답률 ${rate}% (${st.n}회)` : '아직 안 풀었어요'}</span></div>
      <div class="bar"><i style="width:${rate}%"></i></div>
    </button>`;
  };
  $app.innerHTML = `
    <h1>${esc(student)}, 오늘도 한 걸음!</h1>
    <p class="lead">틀리면 힌트를 보고 한 번 더 도전할 수 있어요. 틀린 문제는 오답 노트에 모여요.</p>
    <div class="modes">${['that', 'verb', 'fix', 'meaning', 'review', 'exam'].map(card).join('')}</div>
    <h2>🛠️ 어법 고치기 범위</h2>
    <div class="chips">${FIX_CATS.map(c => `<button class="chip ${c === fixCat ? 'on' : ''}" data-cat="${c}">${c.replace('어법-', '')}</button>`).join('')}</div>
    <p class="foot">학습지: 상명중 1학년 2학기 영어 6과 문법 (that절 · to부정사 · 동명사)<br><a href="report.html">선생님·보호자용 결과 보기</a></p>`;
  $app.querySelectorAll('.mode').forEach(b => b.onclick = () => startSession(b.dataset.mode));
  $app.querySelectorAll('.chip').forEach(b => b.onclick = () => { fixCat = b.dataset.cat; renderHome(); });
}

// ───────── 세션 ─────────
let session = null;

function pickExam() {
  const by = m => shuffle(Object.values(BANK).filter(i => i.mode === m));
  return shuffle([...by('that').slice(0, 5), ...by('verb').slice(0, 5), ...by('fix').slice(0, 7), ...by('meaning').slice(0, 3)]);
}

function startSession(mode, ids) {
  let items;
  if (ids) items = ids.map(id => BANK[id]);
  else if (mode === 'exam') items = pickExam();
  else items = shuffle(poolFor(mode)).slice(0, mode === 'review' ? 15 : SESSION_SIZE);
  if (!items.length) return alert('풀 문제가 없어요!');
  session = { id: uuid(), mode, items, idx: 0, results: [], started: Date.now(), tries: 0, done: false };
  renderQuestion();
}

function record(item, userAnswer, ok, correctText) {
  DB.insert('attempts', {
    student_name: student, session_id: session.id, mode: session.mode, question_id: item.id,
    category: item.cat, user_answer: String(userAnswer).slice(0, 400), correct_answer: String(correctText).slice(0, 400),
    is_correct: ok, try_no: session.tries,
  });
}

function finishItem(item, firstOk) {
  session.results.push({ id: item.id, ok: firstOk });
  const w = getWrong();
  if (firstOk) { if (session.mode === 'review') delete w[item.id]; }
  else w[item.id] = (w[item.id] || 0) + 1;
  store.set(wrongKey(), w);
  const st = getStats(); const k = session.mode;
  st[k] = st[k] || { n: 0, c: 0 }; st[k].n++; if (firstOk) st[k].c++;
  store.set(statKey(), st);
  session.done = true;
}

function header(item) {
  const n = session.items.length, i = session.idx;
  return `
    <div class="progress"><span>${i + 1} / ${n}</span><div class="track"><i style="width:${(i / n) * 100}%"></i></div><span>✔ ${session.results.filter(r => r.ok).length}</span></div>
    <div class="qmeta"><span class="tag">${esc(MODES[item.mode].title)}</span>${item.cat && item.mode === 'fix' ? `<span class="tag">${esc(item.cat.replace('어법-', ''))}</span>` : ''}${item.src ? `<span class="tag src">${item.src}</span>` : ''}</div>`;
}

function nextBtn() {
  const last = session.idx >= session.items.length - 1;
  return `<div class="btn-row"><button class="btn" id="next">${last ? '결과 보기' : '다음 문제 →'}</button></div>`;
}
function bindNext() {
  const b = document.getElementById('next');
  if (!b) return;
  b.onclick = () => { session.idx++; session.tries = 0; session.done = false; session.idx >= session.items.length ? renderResult() : renderQuestion(); };
  b.focus();
}

function renderQuestion() {
  const item = session.items[session.idx];
  session.tries = 0; session.done = false;
  ({ that: renderThat, verb: renderVerb, meaning: renderMeaning, fix: renderFix })[item.mode](item);
  window.scrollTo({ top: 0 });
}

// ───────── that 용법 ─────────
function renderThat(item) {
  const s = esc(item.s).replace(/\[(that)\]/i, '<u>$1</u>');
  $app.innerHTML = `${header(item)}
    <div class="card">
      <p class="prompt">밑줄 친 that의 용법은?</p>
      <div class="sentence">${s}</div>
      <div class="options cols2">${THAT_OPTIONS.map(o => `<button class="opt" data-k="${o.key}">${o.label}<small>${o.sub}</small></button>`).join('')}</div>
      <div id="fb"></div>
    </div>`;
  $app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (session.done) return;
    session.tries = 1;
    const k = b.dataset.k, ok = k === item.a;
    const right = THAT_OPTIONS.find(o => o.key === item.a);
    $app.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.k === item.a) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    record(item, THAT_OPTIONS.find(o => o.key === k).label, ok, right.label);
    finishItem(item, ok);
    const tip = THAT_CONFUSION[`${k}>${item.a}`];
    document.getElementById('fb').innerHTML = `
      <div class="fb ${ok ? 'good' : 'bad'}">
        <h3>${ok ? '정답! 👍' : `아쉬워요. 정답은 「${right.label}」`}</h3>
        ${!ok && tip ? `<p>💡 <b>${esc(tip)}</b></p>` : ''}
        <p>${esc(item.ex)}</p>
        ${!ok ? `<div class="guide">${THAT_GUIDE.map(esc).join('\n')}</div>` : ''}
      </div>${nextBtn()}`;
    bindNext();
  });
}

// ───────── to / -ing ─────────
const ING_IRREG = { be: 'being', see: 'seeing', win: 'winning', tie: 'tying', lie: 'lying', run: 'running', swim: 'swimming', stop: 'stopping', begin: 'beginning', plan: 'planning' };
const ing = v => ING_IRREG[v] || (/[^e]e$/.test(v) ? v.slice(0, -1) + 'ing' : v + 'ing');

function renderVerb(item) {
  const toF = 'to ' + item.v, ingF = ing(item.v);
  const sent = esc(item.s).replace('___', '<span class="blank" id="blank">&nbsp;?&nbsp;</span>');
  const opts = [{ k: 'to', t: toF }, { k: 'ing', t: ingF }, { k: 'both', t: '둘 다 가능' }];
  $app.innerHTML = `${header(item)}
    <div class="card">
      <p class="prompt">빈칸에 알맞은 형태는? <span class="verbbase">(${esc(item.v)})</span></p>
      <div class="sentence">${sent}</div>
      <div class="options">${opts.map(o => `<button class="opt" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div>
      <div id="fb"></div>
    </div>`;
  $app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (session.done) return;
    session.tries = 1;
    const k = b.dataset.k, ok = k === item.a;
    const ansText = item.a === 'both' ? `${toF} / ${ingF}` : item.a === 'to' ? toF : ingF;
    $app.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.k === item.a) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    document.getElementById('blank').textContent = ansText;
    record(item, opts.find(o => o.k === k).t, ok, ansText);
    finishItem(item, ok);
    let extra = '';
    if (!ok && item.a === 'both') extra = `<p>💡 ${esc(k === 'to' ? toF : ingF)}도 틀린 건 아니지만, <b>${esc(item.key)}</b>는 to부정사·동명사 <b>둘 다</b> 쓸 수 있어요.</p>`;
    if (!ok && k === 'both') extra = `<p>💡 <b>${esc(item.key)}</b>는 둘 중 하나만 쓰거나, 뜻이 달라지는 동사예요.</p>`;
    document.getElementById('fb').innerHTML = `
      <div class="fb ${ok ? 'good' : 'bad'}">
        <h3>${ok ? '정답! 👍' : `정답: ${esc(ansText)}`}</h3>${extra}<p>${esc(item.ex)}</p>
      </div>${nextBtn()}`;
    bindNext();
  });
}

// ───────── 의미 차이 ─────────
function renderMeaning(item) {
  const order = shuffle(item.opts.map((t, i) => ({ t, i })));
  $app.innerHTML = `${header(item)}
    <div class="card">
      <p class="prompt">다음 문장의 뜻으로 알맞은 것은?</p>
      <div class="sentence">${esc(item.s)}</div>
      <div class="options">${order.map(o => `<button class="opt" data-i="${o.i}">${esc(o.t)}</button>`).join('')}</div>
      <div id="fb"></div>
    </div>`;
  $app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (session.done) return;
    session.tries = 1;
    const i = +b.dataset.i, ok = i === item.a;
    $app.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.i === item.a) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    record(item, item.opts[i], ok, item.opts[item.a]);
    finishItem(item, ok);
    document.getElementById('fb').innerHTML = `
      <div class="fb ${ok ? 'good' : 'bad'}"><h3>${ok ? '정답! 👍' : '아쉬워요!'}</h3><p>${esc(item.ex)}</p></div>${nextBtn()}`;
    bindNext();
  });
}

// ───────── 어법 고치기 ─────────
function diffHtml(from, to) {
  return wordDiff(from, to).map(d => d.type === 'same' ? esc(d.w) : `<span class="${d.type}">${esc(d.w)}</span>`).join(' ');
}

function renderFix(item) {
  $app.innerHTML = `${header(item)}
    <div class="card">
      <p class="prompt">어법상(또는 내용상) 어색한 부분을 바르게 고쳐 <b>문장 전체</b>를 쓰세요. 고칠 곳이 없으면 X.</p>
      ${item.ctx ? `<div class="ctx">${esc(item.ctx)}</div>` : ''}
      <div class="sentence">${esc(item.q)}</div>
      <textarea class="answer" id="ans" spellcheck="false" autocapitalize="off" autocomplete="off">${esc(item.q)}</textarea>
      <div class="howto">✍️ 위 문장이 미리 들어 있어요. 틀린 부분만 고친 뒤 <b>제출</b>하세요. (Ctrl+Enter로도 제출)</div>
      <div class="btn-row">
        <button class="btn" id="submit">제출</button>
        <button class="btn ghost" id="noErr">X (고칠 곳 없음)</button>
        <button class="btn ghost" id="reset">처음 문장으로</button>
      </div>
      <div id="fb"></div>
    </div>`;
  const ta = document.getElementById('ans');
  ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
  document.getElementById('submit').onclick = () => submitFix(item, ta.value);
  document.getElementById('noErr').onclick = () => submitFix(item, 'X');
  document.getElementById('reset').onclick = () => { ta.value = item.q; ta.focus(); };
  ta.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); submitFix(item, ta.value); } };
}

function submitFix(item, value) {
  if (session.done) return;
  const r = grade(item, value);
  if (r.empty) return;
  session.tries++;
  const best = item.ans[0];
  const isX = best === 'X';
  record(item, value, r.ok, best);
  const $fb = document.getElementById('fb');

  if (r.ok) {
    finishItem(item, session.tries === 1);
    $fb.innerHTML = `<div class="fb good">
        <h3>${session.tries === 1 ? '정답! 완벽해요 👍' : '두 번째에 성공! 👏 (오답 노트에 남겨 둘게요)'}</h3>
        ${isX ? '' : `<div class="label">이렇게 고쳤어요</div><div class="diff">${diffHtml(item.q, best)}</div>`}
        <p>${esc(item.ex)}</p>
        ${item.ans.length > 1 && !isX ? `<p class="label">다른 정답: ${item.ans.slice(1).map(esc).join(' / ')}</p>` : ''}
      </div>${nextBtn()}`;
    lockFix(); bindNext(); return;
  }

  if (session.tries === 1) {
    let msg = '';
    if (r.unchanged && !isX) msg = '문장을 그대로 냈어요. 이 문장에는 <b>고칠 곳이 있어요!</b>';
    else if (normalizeX(value) && !isX) msg = 'X를 골랐지만 이 문장에는 <b>고칠 곳이 있어요!</b>';
    else if (isX) msg = '음… 정말 틀린 곳이 있을까요? 원래 문장을 다시 꼼꼼히 읽어 보세요.';
    else if (r.nearMiss) msg = '거의 다 왔어요! <b>철자나 띄어쓰기 한두 글자</b>가 달라요.';
    else msg = '아직 고칠 곳이 남았거나, 고치지 않아도 될 곳을 바꿨어요.';
    $fb.innerHTML = `<div class="fb hint">
        <h3>🤔 한 번 더 생각해 볼까요?</h3>
        <p>${msg}</p>
        <p>💡 힌트: ${esc(FIX_HINTS[item.tag] || FIX_HINTS.mixed)}</p>
        <div class="btn-row"><button class="btn soft" id="giveup">정답 보기</button></div>
      </div>`;
    document.getElementById('giveup').onclick = () => showFixAnswer(item, value);
    document.getElementById('ans').focus();
    return;
  }
  showFixAnswer(item, value);
}
const normalizeX = v => normalize(v) === 'X';

function showFixAnswer(item, value) {
  if (session.done) return;
  finishItem(item, false);
  const best = item.ans[0];
  const isX = best === 'X';
  const mine = normalizeX(value) ? 'X (고칠 곳 없음)' : value.trim();
  $app.querySelector('#fb').innerHTML = `<div class="fb bad">
      <h3>정답을 확인해요 📌</h3>
      ${isX ? `<p><b>이 문장은 고칠 곳이 없어요 → X</b></p>` : `
        <div class="label">원래 문장 → 정답 (초록: 바꾼 곳, 빨강: 지운 곳)</div>
        <div class="diff">${diffHtml(item.q, best)}</div>`}
      <div class="label">내 답 → 정답 비교</div>
      <div class="diff">${isX || normalizeX(value) ? esc(mine) : diffHtml(mine, best)}</div>
      <p>📖 ${esc(item.ex)}</p>
      ${item.ans.length > 1 && !isX ? `<p class="label">다른 정답: ${item.ans.slice(1).map(esc).join(' / ')}</p>` : ''}
    </div>${nextBtn()}`;
  lockFix(); bindNext();
}
function lockFix() {
  ['submit', 'noErr', 'reset'].forEach(id => { const b = document.getElementById(id); if (b) b.disabled = true; });
  const ta = document.getElementById('ans'); if (ta) ta.readOnly = true;
}

// ───────── 결과 ─────────
function correctText(item) {
  if (item.mode === 'that') return THAT_OPTIONS.find(o => o.key === item.a).label;
  if (item.mode === 'verb') return item.a === 'both' ? `to ${item.v} / ${ing(item.v)}` : item.a === 'to' ? `to ${item.v}` : ing(item.v);
  if (item.mode === 'meaning') return item.opts[item.a];
  return item.ans[0] === 'X' ? 'X (고칠 곳 없음)' : item.ans[0];
}
function questionText(item) {
  if (item.mode === 'that') return item.s.replace(/\[(that)\]/i, '‹$1›');
  if (item.mode === 'verb') return item.s + ` (${item.v})`;
  if (item.mode === 'meaning') return item.s;
  return item.q;
}

function renderResult() {
  const res = session.results, total = res.length, correct = res.filter(r => r.ok).length;
  const dur = Math.round((Date.now() - session.started) / 1000);
  DB.insert('sessions', { id: session.id, student_name: student, mode: session.mode, total, correct, duration_sec: dur });
  const byCat = {};
  res.forEach(r => { const c = BANK[r.id].cat; byCat[c] = byCat[c] || { n: 0, c: 0 }; byCat[c].n++; if (r.ok) byCat[c].c++; });
  const wrong = res.filter(r => !r.ok).map(r => BANK[r.id]);
  const pct = total ? Math.round(correct / total * 100) : 0;
  const msg = pct >= 90 ? '최고예요! 🏆' : pct >= 70 ? '잘했어요! 조금만 더 💪' : pct >= 50 ? '절반 넘었어요! 오답을 꼭 다시 봐요' : '괜찮아요, 틀린 만큼 배워요 🌱';
  $app.innerHTML = `
    <div class="card score">
      <div>${esc(MODES[session.mode].title)} 결과</div>
      <div class="big">${correct}<small> / ${total}</small></div>
      <div>${msg} · ${Math.floor(dur / 60)}분 ${dur % 60}초</div>
    </div>
    <h2>유형별 정답률 (첫 시도 기준)</h2>
    <div class="card">${Object.entries(byCat).map(([c, v]) => `
      <div class="catrow"><span>${esc(c)}</span><div class="bar"><i style="width:${v.c / v.n * 100}%"></i></div><span>${v.c}/${v.n}</span></div>`).join('')}
    </div>
    <h2>틀린 문제 다시 보기 (${wrong.length})</h2>
    <div class="wronglist">${wrong.length ? wrong.map(it => `
      <div class="wi"><div class="s">${esc(questionText(it))}</div>
      <div class="a">→ ${esc(correctText(it))}</div><div class="e">${esc(it.ex)}</div></div>`).join('') : '<div class="empty">틀린 문제가 없어요! 🎉</div>'}
    </div>
    <div class="btn-row">
      ${wrong.length ? `<button class="btn" id="retry">틀린 문제만 다시 풀기</button>` : ''}
      <button class="btn ghost" id="again">같은 유형 새로 풀기</button>
      <button class="btn ghost" id="home">처음으로</button>
    </div>`;
  const ids = wrong.map(w => w.id), mode = session.mode;
  session = null;
  const r = document.getElementById('retry'); if (r) r.onclick = () => startSession('review', ids);
  document.getElementById('again').onclick = () => startSession(mode === 'review' ? 'exam' : mode);
  document.getElementById('home').onclick = renderHome;
}

// ───────── 시작 ─────────
student ? renderHome() : renderLogin();
