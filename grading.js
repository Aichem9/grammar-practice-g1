// 서술형(문장 다시 쓰기) 채점 유틸
function normalize(str) {
  let s = String(str || '')
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/[“”]/g, '"')
    .toLowerCase()
    .trim();
  if (/^(x|ｘ|×|없음|고칠\s*곳\s*없음)$/.test(s)) return 'X';
  s = s
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bcan't\b/g, 'cannot')
    .replace(/\bcan not\b/g, 'cannot')
    .replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am')
    .replace(/'re\b/g, ' are')
    .replace(/'ll\b/g, ' will')
    .replace(/'ve\b/g, ' have')
    .replace(/\b(it|he|she|that|what|there|who|where|here)'s\b/g, '$1 is')
    .replace(/[.,!?;:"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return s;
}

function grade(item, input) {
  const n = normalize(input);
  if (!n) return { ok: false, empty: true };
  const accepted = item.ans.map(normalize);
  if (accepted.includes(n)) return { ok: true };
  // 고칠 곳 없는 문항에서 원문 그대로 다시 쓴 경우도 정답 처리
  if (accepted.includes('X') && n === normalize(item.q)) return { ok: true };
  const unchanged = n === normalize(item.q);
  // 가장 가까운 정답과의 문자 거리 → 오타 안내
  let best = Infinity;
  accepted.forEach(a => { if (a !== 'X') best = Math.min(best, editDistance(n, a)); });
  return { ok: false, unchanged, nearMiss: best > 0 && best <= 2 };
}

function editDistance(a, b) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 10) return 99;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

// 단어 단위 diff (LCS). 반환: [{w, type:'same'|'del'|'add'}]
function wordDiff(fromStr, toStr) {
  const a = String(fromStr).split(/\s+/).filter(Boolean);
  const b = String(toStr).split(/\s+/).filter(Boolean);
  const key = w => w.toLowerCase().replace(/[.,!?;:"]/g, '').replace(/[’]/g, "'");
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--)
      dp[i][j] = key(a[i]) === key(b[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = [];
  let i = 0, j = 0;
  while (i < m && j < n) {
    if (key(a[i]) === key(b[j])) { out.push({ w: b[j], type: 'same' }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ w: a[i], type: 'del' }); i++; }
    else { out.push({ w: b[j], type: 'add' }); j++; }
  }
  while (i < m) out.push({ w: a[i++], type: 'del' });
  while (j < n) out.push({ w: b[j++], type: 'add' });
  return out;
}

if (typeof module !== 'undefined') module.exports = { normalize, grade, wordDiff, editDistance };
