import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { EVENT, EXAMPLE_SPONSORS, FAQS, FORMATS, GATES, INTEGRATIONS, JUDGING, PACKAGES, PRIZES, SPONSORS, TRACKS } from '../public/src/data/event.js';
import { DOCS, GUIDES, MAP_ZONES, REQUIREMENTS } from '../public/src/data/content.js';
import { ROLES, SAMPLE_PROFILES } from '../public/src/data/people.js';
import { QUESTS } from '../public/src/lib/game.js';
import { toMinutes } from '../public/src/lib/time.js';

const root = new URL('../public/', import.meta.url);
const sources = (dir = 'src') => readdirSync(new URL(`${dir}/`, root), { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? sources(`${dir}/${entry.name}`) : [`${dir}/${entry.name}`]));
const appText = [...sources().filter((file) => file.endsWith('.js') && !file.includes('vendor/')), 'index.html', 'manifest.webmanifest'].map((file) => readFileSync(new URL(file, root), 'utf8')).join('\n');
const ROUTE_NAMES = ['', 'home', 'waitlist', 'register', 'profile', 'checkin', 'team', 'inbox', 'submit', 'quests', 'schedule', 'guides', 'docs', 'requirements', 'map', 'prizes', 'sponsors', 'settings', 'more'];

test('the schedule is two days: ordered sessions, 795 build minutes, code freeze at 16:00 on Sunday and demos at 16:45', () => {
  for (const format of Object.values(FORMATS)) {
    assert.deepEqual(format.days.map((day) => day.date), format.dates);
    let build = 0;
    for (const day of format.days) {
      let last = 0;
      for (const session of day.sessions) {
        assert.ok(toMinutes(session.start) >= last, `${session.id} starts before the previous session ends`);
        assert.ok(toMinutes(session.end) > toMinutes(session.start), session.id);
        if (session.type === 'build') build += toMinutes(session.end) - toMinutes(session.start);
        last = toMinutes(session.end);
      }
    }
    assert.equal(build, format.buildMinutes, format.id);
  }
  assert.deepEqual(Object.keys(FORMATS), ['A'], 'one format, with no choice between formats');
  assert.equal(FORMATS.A.buildMinutes, 795);
  const ids = Object.values(FORMATS).flatMap((format) => format.days.flatMap((day) => day.sessions.map((session) => session.id)));
  assert.equal(new Set(ids).size, ids.length);
  // Saturday 12 and Sunday 13 December 2026.
  assert.equal(FORMATS.A.dateLabel, 'Saturday 12 and Sunday 13 December 2026');
  assert.deepEqual(FORMATS.A.dates, ['2026-12-12', '2026-12-13']);
  assert.deepEqual(FORMATS.A.dates.map((date) => new Date(`${date}T12:00:00+07:00`).getUTCDay()), [6, 0], '12 December 2026 is a Saturday and 13 December a Sunday');
  const [saturday, sunday] = FORMATS.A.days;
  assert.deepEqual(FORMATS.A.days.map((day) => day.label), ['Day 1 · Saturday 12 December', 'Day 2 · Sunday 13 December']);
  // Daytime only: doors at 08:30, and the venue closes at 19:00 on Saturday and 18:45 on Sunday.
  assert.deepEqual(FORMATS.A.days.map((day) => [day.sessions[0].start, day.sessions.at(-1).end]), [['08:30', '19:00'], ['08:30', '18:45']]);
  assert.equal(FORMATS.A.hours, '08:30–19:00 on Saturday and 08:30–18:45 on Sunday');
  assert.equal(FORMATS.A.close, '19:00 on Saturday and 18:45 on Sunday');
  // Breakfast and lunch on both days, and dinner on Saturday.
  const meals = (day) => day.sessions.filter((session) => /breakfast|lunch|dinner/i.test(session.title)).map((session) => session.title);
  assert.deepEqual(meals(saturday), ['Check-in and breakfast', 'Lunch', 'Dinner and venue close']);
  assert.deepEqual(meals(sunday), ['Breakfast and technical check', 'Lunch']);
  // Everything is due on Sunday: code freeze at 16:00, submissions by 16:30, finalist demos 16:45–17:45, awards 18:15–18:45.
  assert.ok(!saturday.sessions.some((session) => ['submission', 'demo'].includes(session.type)), 'nothing is due on Saturday');
  const freeze = sunday.sessions.find((session) => session.type === 'submission');
  assert.match(freeze.title, /code freeze/i);
  assert.deepEqual([freeze.start, freeze.end], ['16:00', '16:30']);
  assert.deepEqual([FORMATS.A.codeFreeze, FORMATS.A.submissionsClose], [freeze.start, freeze.end]);
  const demos = sunday.sessions.find((session) => session.type === 'demo');
  assert.deepEqual([demos.start, demos.end], ['16:45', '17:45']);
  assert.equal(FORMATS.A.demos, demos.start);
  assert.equal(toMinutes(demos.end) - toMinutes(demos.start), JUDGING.finalists * JUDGING.slotMinutes, 'ten six-minute slots');
  assert.deepEqual([sunday.sessions.at(-1).title, sunday.sessions.at(-1).start], ['Awards and close', '18:15']);
});

test('nothing in the app still says one day, 19 December, 08:00, 18:00 or 20:00', () => {
  assert.doesNotMatch(appText, /19 December|2026-12-19|one-day|\bone day\b|single day|\b(08|18|20):00\b/i);
  // 16:30 is now only the Sunday submission deadline and the start of the shortlist.
  for (const [line] of appText.matchAll(/[^\n]*16:30[^\n]*/g)) assert.match(line, /submission|shortlist/i, line);
});

test('prizes come from the sponsor tiers, are paid in VND or goods, and nothing claims money that is not there', () => {
  assert.deepEqual(PRIZES.categories.map((item) => item.id), ['grand', 'track', 'named']);
  assert.equal(JUDGING.rubric.reduce((sum, item) => sum + item.points, 0), 100);
  assert.equal(JUDGING.slot.reduce((sum, part) => sum + part.minutes, 0), JUDGING.slotMinutes);
  assert.equal(JUDGING.finalists, 10);
  assert.deepEqual(TRACKS.map((track) => track.id), ['mobile', 'ai', 'university']);
  assert.ok(PRIZES.notes.some((note) => /canceled, so no prizes will be awarded/.test(note)));
  assert.ok(PRIZES.notes.some((note) => /in VND by bank transfer, or in goods\. Never in crypto/.test(note)));
  assert.ok(PRIZES.notes.some((note) => /over VND 20 million would have carried 10% personal income tax, withheld and declared by the payer/.test(note)));
  assert.deepEqual(TRACKS.map((track) => track.title), ['Consumer mobile', 'AI on mobile', 'First-time builders']);
});

test('the app names no sponsor or prospect, never says "apply now", and keeps registration closed', () => {
  assert.deepEqual(SPONSORS, [], 'only organizations that agreed in writing belong here');
  const prospects = ['Solana Foundation', 'Superteam', 'STVN', 'Touching Grass', 'MagicBlock', 'Solami', 'Cursor', 'xAI', 'GrokBot', 'Team1', 'AI Tinkerers', 'DISSC', 'DSUC', 'DUT', 'OpenAI', 'Anthropic', 'Exa AI', 'Lovable', 'Swinburne University Vietnam is a sponsor'];
  for (const name of prospects) assert.doesNotMatch(appText, new RegExp(`\\b${name}\\b`), name);
  assert.doesNotMatch(appText, /apply now/i);
  assert.equal(GATES.registration.open, false);
  assert.equal(INTEGRATIONS.registrationUrl, null);
  // The four sponsor tiers each have one place on the Sponsors page.
  assert.deepEqual(PACKAGES.map((pack) => pack.id), ['dragon', 'track', 'prize', 'inkind']);
  assert.deepEqual(PACKAGES.map((pack) => pack.contribution.split(' · ')[0]), ['$3,000', '$1,500', '$500', 'Goods or services']);
  for (const pack of PACKAGES) assert.ok(pack.name && pack.contribution && pack.placement && pack.funds.length, pack.id);
  // Preview mode's placeholder brands are plainly placeholders, and every package has at least one.
  for (const example of EXAMPLE_SPONSORS) assert.match(example.name, /^Your /);
  for (const pack of PACKAGES) assert.ok(EXAMPLE_SPONSORS.some((example) => example.package === pack.id), pack.id);
  // The FAQ says what happened first, then what was planned.
  assert.match(FAQS[0].a, /^No\. .+ was canceled and did not take place\. No new date has been announced\./);
  const faq = FAQS.map((item) => `${item.q} ${item.a}`).join(' ');
  for (const words of [/free, two-day hackathon/, /breakfast and lunch on both days and dinner on Saturday/, /registration and the waitlist are closed/, INTEGRATIONS.supabase ? /Delete my data in Settings/ : /Reset the app in Settings deletes them\. Accounts are switched off/, /Up to 4 people/, /public GitHub repository/, /in VND by bank transfer, or in goods\. Never in crypto/i, /not run or endorsed by Solana Mobile/, /guardian/, /daytime only/]) assert.match(faq, words);
});

const csp = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')).headers[0].headers
  .find((header) => header.key === 'Content-Security-Policy').value.split(';').map((part) => part.trim().split(/\s+/));
const directive = (name) => csp.find(([key]) => key === name)?.slice(1);

test('with accounts off, the app keeps no database address or key, and the security policy reaches only the app itself', { skip: Boolean(INTEGRATIONS.supabase) }, () => {
  assert.doesNotMatch(appText, /eyJ[\w-]+\.eyJ|[a-z]{20}\.supabase\.co|sb_secret_/);
  assert.deepEqual(directive('connect-src'), ["'self'"]);
  assert.deepEqual(directive('script-src'), ["'self'"]);
  const privacy = JSON.stringify(DOCS.find((doc) => doc.slug === 'privacy').body);
  assert.match(privacy, /on this device only/);
  assert.match(privacy, /cannot show or delete that copy/, 'and says what became of anything sent while accounts were on');
  assert.match(privacy, /Vercel Web Analytics/);
});

test('live services use the public key of one Supabase project, and the security policy allows only that project', { skip: !INTEGRATIONS.supabase }, () => {
  const { url, anonKey, region } = INTEGRATIONS.supabase;
  const { protocol, hostname, pathname } = new URL(url);
  assert.equal(protocol, 'https:');
  assert.equal(pathname, '/');
  assert.match(hostname, /^[a-z]{20}\.supabase\.co$/);
  assert.ok(region);
  // The key ships to every browser, so it must be the public anon role. Never a service_role or secret key.
  for (const [token] of appText.matchAll(/eyJ[\w-]+\.eyJ[\w-]+\.[\w-]+/g)) {
    const claims = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString());
    assert.equal(claims.role, 'anon', 'only the anon key may appear in the app');
    assert.equal(claims.ref, hostname.split('.')[0]);
  }
  assert.ok(appText.includes(anonKey));
  assert.doesNotMatch(appText, /sb_secret_/);
  assert.deepEqual(directive('connect-src'), ["'self'", `https://${hostname}`, `wss://${hostname}`]);
  assert.deepEqual(directive('script-src'), ["'self'"]);
});

test('sample profiles are labelled, complete and use known roles and tracks', () => {
  assert.equal(new Set(SAMPLE_PROFILES.map((profile) => profile.id)).size, SAMPLE_PROFILES.length);
  for (const profile of SAMPLE_PROFILES) {
    assert.equal(profile.sample, true, profile.id);
    assert.ok(ROLES.some((role) => role.id === profile.role), profile.id);
    assert.ok(profile.tracks.every((id) => TRACKS.some((track) => track.id === id)), profile.id);
    assert.ok(profile.skills.length >= 3 && profile.bio.length > 20, profile.id);
  }
});

test('guides, docs, requirements and map zones are well formed', () => {
  for (const list of [GUIDES, DOCS]) assert.equal(new Set(list.map((item) => item.slug)).size, list.length);
  const requirementIds = REQUIREMENTS.flatMap((group) => group.items.map((item) => item.id));
  assert.equal(new Set(requirementIds).size, requirementIds.length);
  for (const zone of MAP_ZONES) assert.ok(zone.x >= 0 && zone.y >= 0 && zone.x + zone.w <= 800 && zone.y + zone.h <= 400, zone.id);
  for (const [i, a] of MAP_ZONES.entries()) for (const b of MAP_ZONES.slice(i + 1)) {
    assert.ok(a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y, `${a.id} overlaps ${b.id}`);
  }
  const external = [...appText.matchAll(/https?:\/\/[^\s'"`)<]+/g)].map(([url]) => url);
  for (const url of external) assert.ok(url.startsWith('https://'), url);
});

test('every in-app link and quest route leads somewhere real', () => {
  const targets = [
    ...[...appText.matchAll(/href="#\/([^"$]*)"/g)].map(([, path]) => path),
    ...[...appText.matchAll(/route: '([^']+)'/g)].map(([, path]) => path),
    ...QUESTS.map((quest) => quest.route),
  ];
  assert.ok(targets.length > 40);
  for (const target of targets) {
    const [name, slug] = target.split('/');
    assert.ok(ROUTE_NAMES.includes(name), `unknown route: ${target}`);
    if (slug && name === 'guides') assert.ok(GUIDES.some((guide) => guide.slug === slug), target);
    if (slug && name === 'docs') assert.ok(DOCS.some((doc) => doc.slug === slug), target);
    if (slug && name === 'inbox') assert.ok(['guide', 'announcements', 'team'].includes(slug), target);
  }
});

test('the event is independent: no "Solana Mobile" track, no fast-track prize and no crypto payouts', () => {
  assert.match(EVENT.independence, /independent event\. It is not run or endorsed by Solana Mobile\./);
  for (const track of TRACKS) assert.doesNotMatch(track.title, /Solana Mobile/);
  // "Solana Mobile" appears only in the independence line, its FAQ and links to its developer docs.
  for (const [match] of appText.matchAll(/[^.\n`]*Solana Mobile[^.\n`]*/g)) {
    assert.match(match, /not run or endorsed by Solana Mobile|Was this a Solana Mobile event|Solana Mobile developer docs/, match);
  }
  assert.doesNotMatch(appText, /fast-track(?! is)|USDC|USDT|USDG|paid in (SOL|crypto|tokens)/i);
  assert.equal(EVENT.teamMax, 4);
});

test('the venue answers name the planned venue and S-Talent Cafe, which was also available', async () => {
  const { answer } = await import('../public/src/lib/guide.js');
  const { EVENT } = await import('../public/src/data/event.js');
  const reply = answer('Where is the venue?');
  assert.match(reply.text, /planned venue was Swinburne University Vietnam/);
  assert.match(reply.text, /The event was canceled\./);
  assert.match(reply.text, /S-Talent Cafe was also available, with two floors, a large event space, a big-screen projector and a rooftop\./);
  assert.match(EVENT.venue.alternative, /^S-Talent Cafe/);
});
