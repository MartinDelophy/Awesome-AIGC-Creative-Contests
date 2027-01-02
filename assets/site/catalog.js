// The repository's active directory uses calendar dates in Asia/Shanghai.
// Keep organizer-provided wall times visible. Only parse explicit offsets.
const DAY = 86400000;
export const dayKey = (time = Date.now()) => new Date(time + 8 * 3600000).toISOString().slice(0, 10);
export const daysBetween = (from, to) => (Date.parse(to) - Date.parse(from)) / DAY;
export const localize = (item, lang) => lang === 'en' ? { ...item, ...item.en } : item;

const offsets = new Map([
  ['UTC',0], ['JST',540], ['CET',60], ['PST',-480], ['EST',-300], ['China Standard Time',480],
]);
function deadlineTime(row) {
  const zone = row.en.timezone.replaceAll('−','-');
  const time = zone.match(/(?:^|[\s,])([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?\b/);
  if (!time || /not stated|not specified|unknown/i.test(zone)) return null;
  // A fixed primary zone takes precedence over explanatory alternate times.
  const prefix = zone.slice(0,time.index).trim();
  const named = prefix.match(/(?:^|\s)(UTC|JST|CET|PST|EST|China Standard Time)$/)?.[1];
  const offset = zone.match(/\bUTC([+-])(\d{1,2})(?::([0-5]\d))?\b/);
  const minutes = named ? offsets.get(named)
    : offset ? (offset[1] === '-' ? -1 : 1) * (Number(offset[2]) * 60 + Number(offset[3] || 0))
    : offsets.get(zone.split(',')[0].trim());
  if (minutes == null) return null;
  return Date.parse(row.deadline) + ((+time[1] * 60 + +time[2] - minutes) * 60 + Number(time[3] ?? 59) + 1) * 1000;
}

export function deadlineDay(row) {
  const end = deadlineTime(row);
  return end == null ? row.deadline : dayKey(end - 1);
}

export function phase(row, now = Date.now()) {
  const today = dayKey(now);
  const end = deadlineTime(row);
  if (end == null ? row.deadline < today : now >= end) return 'closed';
  if (row.start_date > today) return 'upcoming';
  return daysBetween(today, deadlineDay(row)) <= 3 ? 'soon' : 'open';
}

const artwork = new Map([
  ['runway-ai-festival-film-2027','runway'],
  ['omni-tokyo-2027','tokyo'],
  ['twilio-voice-ai-hackathon-2027','twilio'],
  ['aigc-asia-university-2027','asia'],
  ['slapjam-ai-4-2026','slap4'],
  ['rain-film-festival-2027','rain'],
  ['indian-pixels-ai-film-2026-27','india'],
  ['in-silico-awards-fiction-2027','silico'],
  ['ai-film-festival-nz-2027','nz'],
  ['jiangsu-fire-safety-aigc-2026','fire'],
  ['slapjam-ai-5-2027','slap5'],
  ['hkust-pulsant-ai-music-2027','pulsant'],
  ['file-2027-art-technology','file'],
]);
// New editorial cover assets are named by stable contest ID. Keep the
// historical artwork map and featured ordering unchanged.
// Dedicated local artwork, including licensed editorial images (see covers/SOURCES.md).
const generatedArtwork = new Set([
  'handan-heshibi-aigc-2026',
  'qwen-power-of-taste-2027',
  'eu-china-ai-cinema-2027',
  'higgsfield-animation-contest-2027',
  'higgsfield-arena-zero-2027',
  'quince-ai-short-film-2027',
  'fairovision-2027',
  'bikinkepoaja-ai-video-2027',
  'runway-ai-festival-other-tracks-2027',
  'picsart-seedance-26-2027',
  'picsart-firegoat-2027',
  'piclumen-happywan-2027',
  'okaypic-new-year-video-2027',
  'prompty-awards-2026',
  'rome-ai-festival-2027',
  'genflick-ai-film-2027',
  'golden-state-ai-film-2027',
  'omni-errata-first-cut-2027',
  'hkaiiff-unicorn-2027',
  'dana-ai-film-2027',
  'aicd-app-agent-2027',
  'duomika-holiday-ai-game-jam-2027',
  'nextsound-ai-music-2026',
  'vibegame-ai-jam-1-2027',
  'fundex-beyond-prompt-2027',
  'sapporo-ai-film-festival-2027',
  'bochnia-ai-film-festival-2027',
  'uk-film-ai-awards-2027',
  'milan-ai-festival-2027',
  'nyaiiff-newfield-2027',
  'mdesignweek-aigc-2027',
  'numeracy-ai-poetry-2027',
  'world-ai-music-festival-jan-2027',
  'cdec-baidu-s5-interactive-2027',
  'fecimu-ai-short-2027',
  'waiff-abidjan-2027',
  'cannes-ai-film-awards-2027',
  'agentic-game-jam-1-2027',
  'one-odd-rule-ai-game-jam-1-2027',
  'prix-ars-electronica-music-sound-performance-2027',
  'dbew-ai-future-design-2027',
  'webq3-browser-game-jam-2027',
  'aimee-awards-2026-27',
  'toronto-ai-new-wave-2027',
  'duomika-ai-game-jam-2-2027',
]);
// Keep runtime fallback for unregistered records; checked-in contests must have art.
const pendingArtwork = new Set();
export const hasDedicatedArtwork = row => artwork.has(row.id) || generatedArtwork.has(row.id);
export const isArtworkPending = row => pendingArtwork.has(row.id);
export function art(row) {
  const name = artwork.get(row.id) || (generatedArtwork.has(row.id) ? row.id : null);
  return name ? `./assets/site/covers/${name}.webp` : null;
}

const priority = [...artwork.keys()];
const rank = row => {
  const i = priority.indexOf(row.id);
  return i < 0 ? 4.5 : i;
};
const compare = (a,b) => a.deadline.localeCompare(b.deadline) || a.id.localeCompare(b.id);
const sorts = {
  featured: (a,b) => b.verified_on.localeCompare(a.verified_on) || rank(a)-rank(b) || compare(a,b),
  deadline: compare,
  newest: (a,b) => b.verified_on.localeCompare(a.verified_on) || compare(a,b),
  opening: (a,b) => a.start_date.localeCompare(b.start_date) || compare(a,b),
};
const aliases = {
  video: 'video movie film 电影 影视 视频 影像 短片 动画', image: 'image art 图像 设计 海报',
  audio: 'audio music 音乐 音频', app: 'app game 应用 游戏 编程', text: 'writing text 文字 小说 写作',
};
const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[\s\p{P}]+/gu, '');
export function filterRows(rows, { category='all', search='', onlyOpen=false, free=false, order='featured' }, now=Date.now()) {
  const q = normalize(search);
  return rows.filter(row => {
    const status = phase(row, now);
    if (status === 'closed' || (onlyOpen && status === 'upcoming')) return false;
    if (category !== 'all' && !row.categories.includes(category)) return false;
    if (free && !/^Free\b/i.test(row.en.fee) && !row.fee.startsWith('免费')) return false;
    if (!q) return true;
    const haystack = [row.title, row.region, row.organizer, row.en.title, row.en.region, row.en.organizer,
      ...row.categories.map(key => aliases[key] || key)];
    return haystack.some(label => normalize(label).includes(q));
  }).sort(sorts[order] || compare);
}

export const isHttps = text => {
  if (typeof text !== 'string' || !/^https:\/\/\S+$/i.test(text)) return false;
  try { return new URL(text).protocol === 'https:'; } catch { return false; }
};
export function isRecord(row) {
  return row && typeof row.id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.id) &&
    Array.isArray(row.categories) && row.categories.length > 0 &&
    row.categories.every(cat => typeof cat === 'string' && /^[a-z-]+$/.test(cat)) &&
    isHttps(row.official_url) && isHttps(row.rules_url) &&
    ['start_date','deadline','verified_on'].every(k => typeof row[k] === 'string' &&
      /^\d{4}-\d\d-\d\d$/.test(row[k]) && Number.isFinite(Date.parse(row[k])) &&
      new Date(row[k]).toISOString().slice(0,10) === row[k]) && row.start_date <= row.deadline &&
    ['title','region','eligibility','organizer','timezone','prize','fee'].every(k =>
      typeof row[k] === 'string' && typeof row.en?.[k] === 'string');
}

// Escape and fold each property at 75 UTF-8 octets (RFC 5545).
const icsText = value => value.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/([,;])/g,'\\$1');
function fold(line) {
  const encoder = new TextEncoder();
  let out='', bytes=0;
  for (const ch of line) {
    const n = encoder.encode(ch).length;
    if (bytes+n>75) { out+='\r\n '; bytes=1; }
    out+=ch;
    bytes+=n;
  }
  return out;
}
export function singleCalendar(row, lang='zh') {
  const text = localize(row, lang);
  const date = day => day.replaceAll('-','');
  const end = new Date(Date.parse(row.deadline)+DAY).toISOString().slice(0,10);
  return [
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Awesome AIGC Creative Contests//Deadlines//EN',
    'CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:${row.id}@awesome-aigc-creative-contests`,
    `DTSTAMP:${date(row.verified_on)}T000000Z`,`DTSTART;VALUE=DATE:${date(row.deadline)}`,
    `DTEND;VALUE=DATE:${date(end)}`,
    `SUMMARY:${lang==='en' ? 'Deadline - ' : '截止日 · '}${icsText(text.title)}`,
    `DESCRIPTION:${icsText(text.timezone+'\n'+text.eligibility+'\n'+row.official_url)}`,
    `URL:${row.official_url}`,'TRANSP:TRANSPARENT','END:VEVENT','END:VCALENDAR','',
  ].map(fold).join('\r\n');
}
