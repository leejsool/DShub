// GitHub 릴리스를 읽어 releases.js 를 만듭니다.
// apps.js 보다 새 버전이 있는 앱만 적고, 페이지(index.html)가 그 내용을 apps.js 위에 덮어 보여 줍니다.
//   node tools/sync-releases.mjs                 apps.js 를 읽고 releases.js 를 씁니다
//   node tools/sync-releases.mjs --apps 다른.js --out 다른.js
// GH_TOKEN(또는 GITHUB_TOKEN)이 있으면 그 토큰으로 GitHub API 를 부릅니다(없어도 공개 저장소는 읽힘).
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/* ---------- 버전·날짜·크기 ---------- */
const parseVer = s => { const m = /^v?(\d+(?:\.\d+)*)$/i.exec(String(s).trim()); return m ? m[1].split('.').map(Number) : null; };
const cmpVer = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; };
const kstDate = iso => new Date(Date.parse(iso) + 9 * 3600e3).toISOString().slice(0, 10);
const mb = bytes => `${Math.max(1, Math.round(bytes / 1e6))}MB`;

/* ---------- '~습니다' 를 '~어요' 로 ---------- */
const H0 = 0xAC00;
const isH = c => c >= '가' && c <= '힣';
const dec = c => { const n = c.charCodeAt(0) - H0; return { L: Math.floor(n / 588), V: Math.floor((n % 588) / 28), T: n % 28 }; };
const enc = ({ L, V, T }) => String.fromCharCode(H0 + L * 588 + V * 28 + T);
const T_B = 17, T_SS = 20, T_L = 8; // 받침 ㅂ, ㅆ, ㄹ
const V_A = 0, V_O = 8, V_EU = 18;
const bright = c => c && isH(c) && [V_A, V_O].includes(dec(c).V);
// ㄹ 받침이 빠진 꼴: 듭니다(들다) → 들어요
const L_DROP = { '듭': '들어', '엽': '열어', '압': '알아', '겁': '걸어', '삽': '살아', '팝': '팔아', '놉': '놀아', '늡': '늘어', '멉': '멀어', '밉': '밀어', '풉': '풀어', '돕': '돌아' };
// 받침 + 습니다 의 불규칙
const IRR_S = { '듣': '들어', '걷': '걸어', '싣': '실어', '낫': '나아', '짓': '지어', '붓': '부어', '잇': '이어', '젓': '저어', '돕': '도와', '곱': '고와', '그렇': '그래', '이렇': '이래', '저렇': '저래', '어떻': '어때' };
const B_REGULAR = new Set(['잡', '좁', '뽑', '입', '씹', '업', '접', '집', '굽', '겹']);
// '입니다' 앞이 이 말이면 '~이다' 동사(보이다·줄이다…), 아니면 '~이다'(문제입니다)
const I_VERB = new Set(['보', '쓰', '줄', '높', '붙', '놓', '녹', '속', '죽', '기울', '끓', '섞', '쌓', '꺾', '깎', '낮', '늦', '앉', '먹', '숙', '덮', '맞', '움직']);

function yoStem(w) { // w: '니다' 바로 앞까지의 낱말(한글만)
  const x = w.at(-1);
  if (x === '습') {
    const s = w.slice(0, -1), y = s.at(-1);
    if (!y || !isH(y)) return null;
    for (const k of Object.keys(IRR_S)) if (s.endsWith(k)) return s.slice(0, -k.length) + IRR_S[k];
    const d = dec(y);
    if (d.T === T_SS) return s + '어';
    if (d.T === T_B && !B_REGULAR.has(y)) return s.slice(0, -1) + enc({ ...d, T: 0 }) + '워';
    return s + ([V_A, V_O].includes(d.V) ? '아' : '어');
  }
  const d = dec(x);
  if (d.T !== T_B) return null;
  const head = w.slice(0, -1), prev = head.at(-1);
  if (x === '입') { // 보입니다 / 문제입니다
    if (I_VERB.has(head)) return head + '여';
    return head + (prev && isH(prev) && dec(prev).T ? '이에' : '예');
  }
  if (L_DROP[x]) return head + L_DROP[x];
  const s = { ...d, T: 0 }, S = enc(s);
  if (S === '하') return head + '해';
  if (S === '르' && prev && isH(prev)) { const p = dec(prev); return head.slice(0, -1) + enc({ ...p, T: T_L }) + (bright(prev) ? '라' : '러'); }
  switch (s.V) {
    case V_O: return head + enc({ ...s, V: 9 });       // 봐
    case 13: return head + enc({ ...s, V: 14 });        // 줘
    case 11: return head + enc({ ...s, V: 10 });        // 돼
    case 20: return head + enc({ ...s, V: 6 });         // 져, 보여
    case V_EU: return head + enc({ ...s, V: bright(prev) ? V_A : 4 }); // 써, 바빠
    case 16: case 19: return head + S + '어';           // 바뀌어
    default: return head + S;                           // 가, 보내, 켜
  }
}
export function toYo(text) {
  return text.replace(/([가-힣]+)니다(?![가-힣])/g, (m, w) => { const r = yoStem(w); return r ? r + '요' : m; });
}

/* ---------- 릴리스 노트에서 제목과 바뀐 점 ---------- */
const plain = s => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/__(.+?)__/g, '$1').replace(/`([^`]+)`/g, '$1')
  .replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
// 괄호 안의 마침표에서는 끊지 않음
const firstSentence = s => {
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '(') depth++; else if (c === ')') depth = Math.max(0, depth - 1);
    else if (!depth && '.!?'.includes(c) && (i + 1 === s.length || /\s/.test(s[i + 1]))) return s.slice(0, i + 1);
  }
  return s;
};
const SKIP = /설치|내려받|다운로드|파일|알아\s?둘|참고|주의|사용\s?방법|업데이트\s?방법|이용\s?조건|라이선스|license|install|download|known|note/i;
const FIX = /고친|고쳐|수정|버그|fix/i;
const NOT_NEWS = /^(이전 버전|비상업|설치 방법|항상 최신|Windows 파일에는|기존 설치판)|https?:\/\//;

// 제목은 끝 괄호를 늘 떼고, 바뀐 점은 길 때만 뗌
function tidy(s, fix, title = false) {
  let t = toYo(firstSentence(plain(s))).replace(/[.。]\s*$/, '').trim();
  if (title || t.length > 60) t = t.replace(/\s*\([^()]*\)$/, '').replace(/[.。]$/, '').trim();
  if (fix && /문제$/.test(t)) t += '를 고쳤어요';
  return t;
}

export function summarize(body) {
  let sec = 'top', para = null, bulletSeen = false;
  const bullets = [];
  for (const raw of String(body || '').split(/\r?\n/)) {
    const line = raw.replace(/\s+$/, '');
    const h = /^#{1,6}\s+(.*)$/.exec(line);
    if (h) {
      const t = plain(h[1]);
      if (/\d+\.\d+/.test(t) && !SKIP.test(t)) { sec = 'top'; continue; } // "## YTDL 1.0.3" 같은 제목줄
      sec = SKIP.test(t) ? 'skip' : FIX.test(t) ? 'fix' : 'change';
      continue;
    }
    const b = /^[-*+]\s+(.*)$/.exec(line); // 맨 앞 글머리표
    if (b) { bulletSeen = true; if (sec !== 'skip') bullets.push({ text: b[1], fix: sec === 'fix' }); continue; }
    // 들여 쓴 글머리표: 위 글머리표가 '문서 고르는 화면'처럼 이름뿐이면 첫 줄을 이어 붙임
    const sub = /^\s+[-*+]\s+(.*)$/.exec(line), last = bullets.at(-1);
    if (sub && last && !last.joined && plain(last.text).length <= 20 && !/[.!?:]$|요$|니다$/.test(plain(last.text))) { last.text = `${plain(last.text)}: ${sub[1]}`; last.joined = true; continue; }
    if (!line.trim() || /^\s/.test(line) || /^\d+[.)]\s/.test(line) || /^>/.test(line)) continue;
    if (!para && !bulletSeen && sec !== 'skip' && !NOT_NEWS.test(plain(line))) para = line;
  }
  const changes = bullets.filter(x => !x.fix), fixes = bullets.filter(x => x.fix);
  const ordered = [...changes, ...fixes].filter(x => !NOT_NEWS.test(plain(x.text)));
  let title, from = -1;
  if (para) title = tidy(para, false, true);
  else if (ordered.length) { title = tidy(ordered[0].text, ordered[0].fix, true); from = 0; }
  else title = '새 버전이 나왔어요';
  let pts = ordered.map((x, i) => ({ t: tidy(x.text, x.fix), i }));
  if (from === 0 && pts.length > 1) pts = pts.slice(1);
  pts = pts.filter(x => x.t && x.t !== title);
  return { title, points: pts.slice(0, 4).map(x => x.t) };
}

/* ---------- GitHub ---------- */
async function releases(repo) {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=30`, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'dshub-release-sync', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  });
  if (!res.ok) throw new Error(`${repo}: GitHub API ${res.status} ${await res.text()}`);
  return (await res.json()).filter(r => !r.draft && !r.prerelease && parseVer(r.tag_name))
    .map(r => ({ ...r, ver: r.tag_name.replace(/^v/i, ''), v: parseVer(r.tag_name) }));
}
const repoOf = url => { const m = /github\.com\/([^/]+\/[^/]+)\/releases/.exec(url || ''); return m && m[1]; };

function mapDownloads(app, rel, warn) {
  return app.downloads.map(d => {
    const m = /github\.com\/[^/]+\/[^/]+\/releases\/(?:download\/([^/]+)|latest\/download)\/([^/?#]+)$/.exec(d.url);
    if (!m) return null;
    const name = m[1] ? m[2].split(app.version).join(rel.ver) : m[2];
    const asset = rel.assets.find(a => a.name === name);
    if (!asset) { warn(`${app.name} ${rel.ver}: '${name}' 파일이 릴리스에 없어 릴리스 페이지로 연결합니다`); return { from: d.url, url: rel.html_url, size: '' }; }
    return { from: d.url, url: m[1] ? asset.browser_download_url : d.url, size: mb(asset.size) };
  }).filter(Boolean);
}

function mapInfo(app, rel, date, downloads) {
  const sizes = new Map();
  for (const d of app.downloads) { const n = downloads.find(x => x.from === d.url); if (d.size && n && n.size && !sizes.has(d.size)) sizes.set(d.size, n.size); }
  return app.info.map(([k, v]) => {
    if (k === '버전') return [k, rel.ver];
    if (k === '업데이트') return [k, date.replaceAll('-', '.')];
    if (k === '파일 크기') return [k, v.replace(/\d+(?:\.\d+)?\s?[MG]B/g, s => sizes.get(s) || s)];
    return [k, v];
  });
}

export async function build(apps, warn = console.warn) {
  const out = {};
  for (const app of apps) {
    const repo = repoOf(app.releases), base = parseVer(app.version);
    if (!repo || !base) continue;
    const all = (await releases(repo)).sort((a, b) => cmpVer(a.v, b.v));
    const newer = all.filter(r => cmpVer(r.v, base) > 0);
    if (!newer.length) continue;
    const latest = newer.at(-1), date = kstDate(latest.published_at);
    const downloads = mapDownloads(app, latest, warn);
    const log = newer.map((r, i) => ({ date: kstDate(r.published_at), app: app.id, from: i ? newer[i - 1].ver : app.version, to: r.ver, text: summarize(r.body).title })).reverse();
    out[app.id] = { base: app.version, version: latest.ver, date, downloads, info: mapInfo(app, latest, date, downloads), news: summarize(latest.body), log };
  }
  return out;
}

export function loadApps(file) {
  const ctx = { window: {} };
  vm.runInNewContext(readFileSync(file, 'utf8'), ctx, { filename: file });
  return ctx.window.HUB;
}

const HEAD = `/*
  자동으로 만드는 파일이에요. 직접 고치지 마세요.
  GitHub Actions(.github/workflows/releases.yml)가 1시간마다 각 앱의 GitHub 릴리스를 확인해
  apps.js 보다 새 버전이 있으면 여기에 적고, 페이지는 이 내용을 apps.js 위에 덮어 보여 줘요.
  apps.js 의 version 을 새 버전으로 고치면 그 앱은 다시 apps.js 내용으로 보여요.
*/
`;

async function main() {
  const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
  const appsFile = resolve(arg('--apps') || resolve(ROOT, 'apps.js'));
  const outFile = resolve(arg('--out') || resolve(ROOT, 'releases.js'));
  const hub = loadApps(appsFile);
  const apps = await build(hub.apps, msg => console.log(process.env.GITHUB_ACTIONS ? `::warning::${msg}` : `경고: ${msg}`));
  writeFileSync(outFile, `${HEAD}window.HUB_RELEASES = ${JSON.stringify({ apps }, null, 2)};\n`);
  const ids = Object.keys(apps);
  console.log(ids.length ? `새 릴리스: ${ids.map(id => `${id} ${apps[id].base} → ${apps[id].version}`).join(', ')}` : '새 릴리스 없음 (apps.js 가 최신)');
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) main().catch(e => { console.error(e.message || e); process.exit(1); });
