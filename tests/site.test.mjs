// Run with Node.js 24: node --test tests/site.test.mjs (Node 22: --experimental-default-type=module).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { art, dayKey, daysBetween, deadlineDay, filterRows, hasDedicatedArtwork, isArtworkPending, isRecord, phase, singleCalendar } from '../assets/site/catalog.js';

const root = new URL('../', import.meta.url);
const json = path => JSON.parse(readFileSync(new URL(path,root),'utf8'));
const stamp = Date.parse('2026-12-30T04:00:00Z');
const sample = {
  id:'sample-competition', title:'示例影像比赛', region:'中国香港', organizer:'艺术中心', categories:['video'],
  start_date:'2026-12-29', deadline:'2026-12-31', verified_on:'2026-12-30',
  timezone:'香港时间 23:59', fee:'免费', prize:'纪念品', eligibility:'个人',
  official_url:'https://example.com/', rules_url:'https://example.com/rules',
  en:{ title:'Sample Film Contest', organizer:'Arts Centre', region:'Hong Kong', timezone:'Hong Kong time, 23:59 (UTC+8)',
    fee:'Free', eligibility:'Individuals', prize:'Souvenir' },
};

test('each record has unique dedicated media or an explicitly tracked temporary missing cover', () => {
  const manifest = json('data/opportunities/manifest.json');
  const rows = json('data/contests.json').concat(...manifest.datasets.map(d=>json('data/opportunities/'+d.path)));
  const posterPaths = new Set();
  const posterHashes = new Set();
  const previewHashes = new Set();
  for (const row of rows) {
    assert.ok(isRecord(row),row.id);
    if (isArtworkPending(row)) {
      assert.equal(hasDedicatedArtwork(row), false, 'Remove completed cover from backlog: ' + row.id);
      assert.equal(art(row), null, 'Pending contest must never reuse another cover: ' + row.id);
      continue;
    }
    assert.ok(hasDedicatedArtwork(row), "Missing dedicated cover registration: " + row.id);
    const poster = art(row);
    assert.ok(existsSync(new URL(poster,root)),poster);
    const preview = new URL(poster.replace(/\.webp$/,'.mp4'),root);
    assert.ok(existsSync(preview),poster);
    assert.ok(!posterPaths.has(poster), 'Duplicate contest cover: ' + row.id + ' (' + poster + ')');
    posterPaths.add(poster);
    for (const [file, hashes] of [[new URL(poster,root),posterHashes],[preview,previewHashes]]) {
      const hash = createHash('sha256').update(readFileSync(file)).digest('hex');
      assert.ok(!hashes.has(hash),'Duplicate media content: ' + row.id);
      hashes.add(hash);
    }
  }
  const unknown = {...sample,id:'new-contest'};
  assert.equal(art(unknown),null);
  assert.equal(isArtworkPending(unknown),false);
  assert.equal(hasDedicatedArtwork(unknown),false);
});

test('January music round stays visible until the submission platform cutoff', () => {
  const row = json('data/contests.json').find(row => row.id==='world-ai-music-festival-jan-2027');
  // The actual data will be pruned when this round closes. Retain the regression fixture.
  const expected = {...sample, deadline:'2027-01-05', en:{...sample.en,timezone:'PST, 23:59 (UTC-8; FilmFreeway)'}};
  const contest = row || expected;
  assert.equal(deadlineDay(contest),'2027-01-06');
  assert.equal(phase(contest,Date.parse('2027-01-05T16:00:00Z')),'soon');
  assert.equal(phase(contest,Date.parse('2027-01-06T07:59:59Z')),'soon');
  assert.equal(phase(contest,Date.parse('2027-01-06T08:00:00Z')),'closed');
  assert.match(singleCalendar(contest,'en').replace(/\r\n /g,''),/FilmFreeway/);
});

test('Pacific platform deadlines retain the full closing minute in Beijing in winter and summer', () => {
  for (const [deadline,timezone,day,end] of [
    ['2027-02-15','PST, 23:59 (UTC-8; FilmFreeway)','2027-02-16','2027-02-16T08:00:00Z'],
    ['2027-04-21','PDT, 23:59 (UTC-7; FilmFreeway)','2027-04-22','2027-04-22T07:00:00Z'],
    ['2027-08-22','PDT, 23:59 (UTC-7; FilmFreeway)','2027-08-23','2027-08-23T07:00:00Z'],
  ]) {
    const row = {...sample,deadline,en:{...sample.en,timezone}};
    assert.equal(deadlineDay(row),day);
    assert.equal(phase(row,Date.parse(end)-1),'soon');
    assert.equal(phase(row,Date.parse(end)),'closed');
  }
});

test('invalid identifiers, invalid dates and unsafe links do not render', () => {
  assert.ok(isRecord(sample));
  for (const patch of [{id:undefined},{id:'a"b'},{categories:[]},{deadline:'2027-02-30'},
    {official_url:'javascript:alert(1)'},{rules_url:'https://example.com/\nX-FIELD:1'}]) {
    assert.ok(!isRecord({...sample,...patch}));
  }
});

test('date-only deadlines use Shanghai days and correctly roll across years', () => {
  assert.equal(dayKey(Date.parse('2026-12-31T16:00:00Z')),'2027-01-01');
  assert.equal(daysBetween('2026-12-30','2027-01-01'),2);
  const row = {...sample,en:{...sample.en, timezone:'Time zone not stated'}};
  assert.equal(phase(row,stamp),'soon');
  assert.equal(phase(row,Date.parse('2026-12-31T16:00:00Z')),'closed');
  assert.equal(phase({...row,start_date:'2026-12-31'},stamp),'upcoming');
  assert.equal(phase({...row,deadline:'2027-01-15'},stamp),'open');
});

test('explicit times and organizer offsets are preserved even across local midnight', () => {
  for (const [timezone,end] of [
    ['JST, 16:59:59 (Dec 30 23:59:59 PST)','2026-12-31T08:00:00Z'],
    ['IST, 23:59 (UTC+5:30)','2026-12-31T18:30:00Z'],
    ['PST, 23:59 (UTC−8)','2027-01-01T08:00:00Z'],
    ['China Standard Time, 23:59:59','2026-12-31T16:00:00Z'],
    ['UTC 23:59 (Jan 1 07:59 Beijing)','2027-01-01T00:00:00Z'],
    ['Brussels CET 23:59 (Jan 1 06:59 Beijing)','2026-12-31T23:00:00Z'],
    ['UTC 22:00 (Jan 1 06:00 Beijing)','2026-12-31T22:01:00Z'],
    ['EST 23:59 (Jan 1 12:59 Beijing)','2027-01-01T05:00:00Z'],
    ['UTC+8 23:59','2026-12-31T16:00:00Z'],
    ['Hong Kong time 23:59 (UTC+8)','2026-12-31T16:00:00Z'],
    ['IST 23:59 (UTC+5:30)','2026-12-31T18:30:00Z'],
    ['Eastern time, 11:59:59 (EDT, UTC−4)','2026-12-31T16:00:00Z']
  ]) {
    const row={...sample,en:{...sample.en,timezone}};
    assert.equal(phase(row,Date.parse(end)-1),'soon',timezone);
    assert.equal(phase(row,Date.parse(end)),'closed',timezone);
  }
});

test('late organizer deadline remains on the site after Beijing midnight', () => {
  const row={...sample,en:{...sample.en,timezone:'UTC 23:59 (Jan 1 07:59 Beijing)'}};
  const midnight=Date.parse('2026-12-31T16:00:00Z');
  assert.equal(deadlineDay(row),'2027-01-01');
  assert.deepEqual(filterRows([row],{},midnight),[row]);
  assert.deepEqual(filterRows([row],{},Date.parse('2027-01-01T00:00:00Z')),[]);
});

test('search in either language composes with category, fees, status and ordering', () => {
  const paid={...sample,id:'paid',categories:['image','video'],deadline:'2027-02-01',fee:'收费',en:{...sample.en,fee:'$25'}};
  const closed={...sample,id:'closed',deadline:'2026-12-29'};
  const upcoming={...sample,id:'future',start_date:'2026-12-31',deadline:'2027-01-01'};
  const ids=filter=>filterRows([upcoming,paid,closed,sample],filter,stamp).map(x=>x.id);
  assert.deepEqual(ids({category:'image'}),['paid']);
  assert.deepEqual(ids({order:'deadline'}),[sample.id,'future','paid']);
  for (const search of ['香港','sAMple-film','Ａｒｔｓ','影视']) {
    assert.deepEqual(ids({free:true,onlyOpen:true,search}),[sample.id]);
  }
  assert.deepEqual(ids({category:'audio'}),[]);
});

test('individual ICS uses a stable UID, date range, UTF-8 folds and escaped text', () => {
  const file=singleCalendar({...sample,eligibility:'个人,团队;不限\n'.repeat(30)});
  assert.ok(file.endsWith('END:VCALENDAR\r\n'));
  for(const line of file.split('\r\n')) assert.ok(Buffer.byteLength(line)<=75);
  const data=file.replace(/\r\n /g,'');
  assert.ok(data.includes('UID:sample-competition@awesome-aigc-creative-contests\r\n'));
  assert.ok(data.includes('DTSTART;VALUE=DATE:20261231\r\nDTEND;VALUE=DATE:20270101'));
  assert.ok(data.includes('个人\\,团队\\;不限\\n'));
  assert.ok(singleCalendar(sample,'en').includes('Sample Film Contest'));
});
