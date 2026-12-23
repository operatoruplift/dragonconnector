// Event facts, taken from the Dragon Connector website (operatoruplift/da-nang-hackathon-proposal,
// site-src/event.json and site-src/i18n/en.json). The event was canceled, so everything here describes
// what was planned. Keep it in the past tense: nothing may read as an invitation (tests/views.test.mjs).

export const EVENT = {
  name: 'Dragon Connector',
  edition: 'Da Nang / 001',
  tagline: 'Build. Ship. Connect.',
  promise: 'Where builders connect.',
  // While true, the event's own steps stay closed whatever the organizers' switches say (lib/gates.js),
  // the waitlist takes no new names, and the cancellation is the newest announcement.
  canceled: true,
  status: 'Canceled',
  summary: 'A free, two-day hackathon for mobile apps on Solana, planned for Da Nang, Vietnam. It was canceled.',
  dates: ['2026-12-12', '2026-12-13'],
  dateLabel: 'Saturday 12 and Sunday 13 December 2026',
  independence: 'Dragon Connector is an independent event. It is not run or endorsed by Solana Mobile.',
  prizePolicy: 'Every prize was to be paid in VND or goods, never in crypto.',
  teamMax: 4,
  timezone: 'Asia/Ho_Chi_Minh',
  timezoneLabel: 'ICT · UTC+7',
  siteUrl: 'https://dragonconnector.com',
  appUrl: 'https://dragonconnector.com/app/',
  handle: '@dragonconnector',
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/dragonconnector/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@dragonconnector' },
    { name: 'Facebook', url: 'https://www.facebook.com/dragonconnector' },
    { name: 'X', url: 'https://x.com/dragonconnector' },
  ],
  rulesUrl: 'https://dragonconnector.com/rules/',
  sponsorsUrl: 'https://dragonconnector.com/sponsors/',
  contactUrl: 'https://dragonconnector.com/organizer/matt-sim/',
  contentUpdated: '23 December 2026',
  organizer: 'Matt Sim, Lead Executive Producer & Organizer',
  venue: {
    name: 'Swinburne University Vietnam',
    city: 'Da Nang',
    // Also available to the organizers.
    alternative: 'S-Talent Cafe was also available, with two floors, a large event space, a big-screen projector and a rooftop.',
  },
};

// Why each of the event's own steps is closed. For an event that is going ahead, the organizers'
// switches in the event_settings table decide, with these as the fallback (see lib/gates.js). Preview
// mode unlocks the closed steps on this device for demonstration only.
export const GATES = {
  registration: { open: false, note: 'The event was canceled, so registration is closed.' },
  checkIn: { note: 'The event was canceled, so check-in is closed.' },
  submissions: { note: 'The event was canceled, so submissions are closed.' },
};

// Live services. Without supabase, the app keeps everything on the device and says so.
export const INTEGRATIONS = {
  registrationUrl: null, // an external registration page, if registration moves elsewhere
  // Accounts, messages, live teams and HQ ran on a Supabase project until November 2026. It is no longer
  // available, so they are off. To run them again: apply supabase/migrations to a new project, set
  // { url, anonKey, region } here and allow its address in connect-src in vercel.json. The anon key is
  // public by design: row-level security decides what it can reach. Never put a secret key here.
  supabase: null,
};

export const PREVIEW_CHECK_IN_CODE = 'DRAGON-001';

const session = (format, day, start, end, title, type, detail = '') => ({ id: `${format}${day}-${start.replace(':', '')}`, start, end, title, type, detail });

export const FORMATS = {
  A: {
    id: 'A',
    label: 'Two days',
    short: 'Two days',
    dateLabel: EVENT.dateLabel,
    dates: EVENT.dates,
    onboarding: 'the week before',
    buildLabel: '13 hours 15 minutes of building',
    buildMinutes: 795,
    hours: '08:30–19:00 on Saturday and 08:30–18:45 on Sunday',
    codeFreeze: '16:00',
    submissionsClose: '16:30',
    demos: '16:45',
    close: '19:00 on Saturday and 18:45 on Sunday',
    note: 'The plan was two days, from idea to demo, with no overnight building on site. Code was to freeze at 16:00 on Sunday, so the judges could see every project before the finalist demos at 16:45.',
    days: [
      {
        date: EVENT.dates[0],
        label: 'Day 1 · Saturday 12 December',
        sessions: [
          session('A', 1, '08:30', '09:15', 'Check-in and breakfast', 'arrival', 'Show your pass, find a table and set up.'),
          session('A', 1, '09:15', '10:00', 'Opening, rules and team formation', 'ceremony', 'The tracks, the rules and a short brief from each sponsor. Solo builders match into teams.'),
          session('A', 1, '10:00', '12:30', 'Build sprint', 'build', 'Mentors walk the room and sponsors hold office hours.'),
          session('A', 1, '12:30', '13:15', 'Lunch', 'meal', 'Included for every participant.'),
          session('A', 1, '13:15', '17:45', 'Build sprint', 'build', 'Mentors and sponsors keep their office hours.'),
          session('A', 1, '17:45', '18:15', 'Progress checkpoint', 'checkpoint', 'Each team shows where it stands and gets the brief for Sunday.'),
          session('A', 1, '18:15', '19:00', 'Dinner and venue close', 'meal', 'Dinner is included. The venue closes at 19:00; there is no overnight building on site.'),
        ],
      },
      {
        date: EVENT.dates[1],
        label: 'Day 2 · Sunday 13 December',
        sessions: [
          session('A', 2, '08:30', '09:00', 'Breakfast and technical check', 'arrival', 'Doors reopen at 08:30. Check your demo setup early.'),
          session('A', 2, '09:00', '12:30', 'Build sprint', 'build', 'The last full sprint, with mentors on hand.'),
          session('A', 2, '12:30', '13:15', 'Lunch', 'meal', 'Included for every participant.'),
          session('A', 2, '13:15', '16:00', 'Final build and pitch preparation', 'build', 'Finish the build and rehearse a three-minute demo.'),
          session('A', 2, '16:00', '16:30', 'Code freeze and submissions', 'submission', 'Code freezes at 16:00. Submit your public GitHub repository and demo link in the app by 16:30.'),
          session('A', 2, '16:30', '16:45', 'Shortlist', 'judging', 'Judges finish screening every submission and name up to ten finalists.'),
          session('A', 2, '16:45', '17:45', 'Finalist demos', 'demo', 'Up to ten finalists: a 3-minute demo, 2 minutes of questions and a minute to change over.'),
          session('A', 2, '17:45', '18:15', 'Judging deliberation', 'judging', 'The judges pick the winners.'),
          session('A', 2, '18:15', '18:45', 'Awards and close', 'ceremony', 'Winners announced, group photo, and home by 18:45.'),
        ],
      },
    ],
  },
};

// The planned tracks. Track sponsors could have named them, and a presenting sponsor could have set its
// own theme. The ids are fixed because the database stores them.
export const TRACKS = [
  { id: 'mobile', title: 'Consumer mobile', description: 'Apps people open every day: social, games, collectibles, habits and payments with friends.', output: 'A working app on a phone, a public repository and a demo', eligibility: 'Open to every team. A track sponsor could have renamed the track and set its challenge.' },
  { id: 'ai', title: 'AI on mobile', description: 'Assistants and agents on the phone that take real actions for the person holding it.', output: 'A working assistant or agent, a public repository and a demo', eligibility: 'Open to every team. API credits depended on a sponsor.' },
  { id: 'university', title: 'First-time builders', description: 'For students and teams at their first hackathon, judged on what they learned and shipped.', output: 'A prototype, a public repository and a short pitch', eligibility: 'For teams where most members are students or at their first hackathon.' },
];

export const JUDGING = {
  finalists: 10,
  slotMinutes: 6,
  slot: [{ label: 'Demo', minutes: 3 }, { label: 'Q&A', minutes: 2 }, { label: 'Transition', minutes: 1 }],
  rubric: [
    { label: 'Working prototype', points: 25 },
    { label: 'User experience', points: 25 },
    { label: 'Technical depth', points: 25 },
    { label: 'Pitch and potential', points: 25 },
  ],
  status: 'Judges were to score every project with a public repository at code freeze, then pick the winners after the finalist demos.',
};

export const PRIZES = {
  // Prizes were to come from the sponsor tiers: a grand prize from the Dragon sponsor, track prizes from
  // track sponsors and named prizes from prize sponsors.
  categories: [
    { id: 'grand', title: 'Grand prize', from: 'The Dragon sponsor' },
    { id: 'track', title: 'Track prizes', from: 'Each track sponsor, for up to 3 tracks' },
    { id: 'named', title: 'Named prizes', from: 'Prize sponsors, such as Best design' },
  ],
  notes: [
    'The event was canceled, so no prizes will be awarded.',
    'Every prize was to be paid in VND by bank transfer, or in goods. Never in crypto or tokens.',
    'Prizes over VND 20 million would have carried 10% personal income tax, withheld and declared by the payer.',
    'Prizes were to be shared equally within a team unless the team said otherwise. The official rules have the details.',
  ],
};

export const TARGETS = [
  { label: 'Registrations', range: '150–250' },
  { label: 'Active builders', range: '80–120' },
  { label: 'Eligible prototypes', range: '20–30' },
];
export const TARGET_NOTE = 'Planning targets for the event, which was canceled.';

// Confirmed sponsors only: organizations that have agreed in writing to be named.
// Shape: { name, package, url, logo, blurb, track, challenge, provides }, where package is one of the
// PACKAGES ids and decides where the sponsor appears. Empty: the event was canceled. Prospects are never
// listed here.
export const SPONSORS = [];

// The four sponsor tiers that were on offer (dragonconnector.com/sponsors), and where each was to
// appear on the Sponsors page.
export const PACKAGES = [
  { id: 'dragon', name: 'Dragon', contribution: '$3,000 · 1 slot', placement: 'The top banner: “Presented by”, with a logo, a description and a link.', funds: ['The event itself: meals, venue, connectivity and the grand prize'] },
  { id: 'track', name: 'Track', contribution: '$1,500 · up to 3', placement: 'A featured card with a logo, the track it names, a description and a link.', funds: ['One track’s prizes and judging'] },
  { id: 'prize', name: 'Prize', contribution: '$500 · up to 6', placement: 'A logo card with its prize and a link.', funds: ['One named prize, paid in full to the winners'] },
  { id: 'inkind', name: 'In-kind', contribution: 'Goods or services', placement: 'A logo in the partners row, with what it provides.', funds: ['Venue, food and drink, apparel, devices, connectivity or media'] },
];

// Placeholder brands that Preview mode shows on the Sponsors page, to show where each tier was to
// appear. They are labelled as examples and never mixed with real sponsors.
export const EXAMPLE_SPONSORS = [
  { name: 'Your brand', package: 'dragon', blurb: 'A line about your company and why it backs Da Nang’s builders, with a link to your page.' },
  { name: 'Your brand', package: 'track', track: 'Consumer mobile track', blurb: 'Names the track and sets its challenge.' },
  { name: 'Your brand', package: 'track', track: 'AI on mobile track', blurb: 'Names the track and sets its challenge.' },
  { name: 'Your brand', package: 'prize', challenge: 'Best design' },
  { name: 'Your brand', package: 'prize', challenge: 'Best first-time team' },
  { name: 'Your brand', package: 'inkind', provides: 'Venue' },
  { name: 'Your brand', package: 'inkind', provides: 'Food and drink' },
  { name: 'Your brand', package: 'inkind', provides: 'Apparel' },
];

export const FAQS = [
  { q: 'Is the event still on?', a: `No. ${EVENT.name} · ${EVENT.edition}, planned for ${EVENT.dateLabel} in Da Nang, was canceled and did not take place. No new date has been announced. The app stays open to explore.` },
  { q: 'Can people still sign up?', a: 'No. The event was canceled, so registration and the waitlist are closed. If you joined the waitlist, you can delete your entry on the Waitlist screen.' },
  { q: 'What happens to my details?', a: INTEGRATIONS.supabase ? 'They are kept on this device and in your Dragon Connector account. Delete my data in Settings removes both.' : 'They stay on this device. Reset the app in Settings deletes them. Accounts are switched off, so nothing you enter is sent to anyone.' },
  { q: 'What was the plan?', a: `A free, two-day hackathon for mobile apps on Solana: ${FORMATS.A.hours}, with breakfast and lunch on both days and dinner on Saturday. The planned venue was Swinburne University Vietnam in Da Nang. ${EVENT.venue.alternative}` },
  { q: 'How big could a team be?', a: `Up to 4 people.${INTEGRATIONS.supabase ? ' You can still find teammates and make a team in this app.' : ''}` },
  { q: 'Who could take part?', a: 'Anyone who wanted to build, including students and first-timers. Participants under 18 needed a parent or guardian’s signed consent.' },
  { q: 'Did code have to be public?', a: `Yes. Code was to freeze at ${FORMATS.A.codeFreeze} on Sunday, with a public GitHub repository submitted in the app by ${FORMATS.A.submissionsClose}. Builders kept ownership of their code.` },
  { q: 'How were prizes to be paid?', a: 'In VND by bank transfer, or in goods. Never in crypto. The event was canceled, so no prizes will be awarded.' },
  { q: 'Was it overnight?', a: `No. Both days were planned as daytime only: the venue was to close at ${FORMATS.A.close}, with no overnight building on site.` },
  { q: 'Was this a Solana Mobile event?', a: 'No. Dragon Connector is independent and is not run or endorsed by Solana Mobile.' },
];
