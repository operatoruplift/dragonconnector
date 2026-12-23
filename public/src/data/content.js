// Guides, docs, the requirements checklist and the venue map. Body blocks are plain data
// ({ p }, { h }, { list }, { links }) that the views escape and render.
import { EVENT, FAQS, FORMATS, INTEGRATIONS, JUDGING } from './event.js';

export const GUIDES = [
  {
    slug: 'first-steps',
    title: 'Your first steps',
    minutes: 2,
    summary: 'What the app can still do now that the event is canceled.',
    body: [
      { p: `${EVENT.name} · ${EVENT.edition} was to be a free, two-day hackathon for mobile apps on Solana, on ${FORMATS.A.dateLabel} in Da Nang. It was canceled, and the app stays open to explore. Every part of it is a quest: each one you complete earns XP and moves you up a level.` },
      { h: 'What still works' },
      { list: [...(INTEGRATIONS.supabase ? ['Build your profile so other builders can find you.', 'Find teammates, message them and make a team.'] : ['Build a profile. It stays on this device.', 'Try matching, intros and teams with sample profiles.']), 'Read the guides and docs, and tick off the checklist.', 'Write up a project as a draft.', 'Turn on preview mode in Settings to see how registration, check-in and submission were to work.'] },
      { h: 'What is closed' },
      { p: `The waitlist, registration, check-in and final submissions, because the event did not take place. ${EVENT.independence} The privacy doc explains where your details are kept.` },
    ],
  },
  {
    slug: 'solana-mobile',
    title: 'Building a consumer mobile app',
    minutes: 3,
    summary: 'Set up for mobile, connect a wallet and plan a demo that works on a phone.',
    body: [
      { p: 'The Consumer mobile track was for apps people open every day, with a clear user problem and a prototype you can demonstrate on a phone.' },
      { h: 'Get set up' },
      { list: [
        'Read the Solana Mobile developer docs and choose your stack: native Android with Kotlin, React Native, or another supported framework.',
        'Use Mobile Wallet Adapter so your app can ask a wallet app on the phone to connect and sign. Test it on an Android device or emulator with a wallet installed.',
        'Build and demo on devnet unless the rules say otherwise.',
        'Keep your repository public, so judges can open it.',
      ] },
      { h: 'Good to know' },
      { list: [
        'You do not need a Seeker phone. Any Android phone or emulator works.',
        `${EVENT.independence}`,
      ] },
      { links: [{ label: 'Solana Mobile developer docs', url: 'https://docs.solanamobile.com' }, { label: 'Solana developer docs', url: 'https://solana.com/docs' }] },
    ],
  },
  {
    slug: 'ai-web3',
    title: 'AI on mobile: ideas that ship',
    minutes: 2,
    summary: 'Scope an assistant or agent you can finish in two days, with a real action at its end.',
    body: [
      { p: 'The AI on mobile track was for assistants and agents on the phone that take real actions for the person holding it.' },
      { h: 'Scope it for the build time' },
      { list: [
        'Pick one user and one job to be done. A narrow workflow that works beats a broad one that does not.',
        'Make the action real: a payment, a booking, a message sent or a record on Solana, not just a chat reply.',
        'Plan a demo path that does not depend on network luck. Cache any model output the live demo needs.',
      ] },
      { h: 'Before you rely on a tool' },
      { list: [
        'Bring your own API keys and budget for usage.',
        'Check that you have the right to use your data. Judges may ask.',
      ] },
    ],
  },
  {
    slug: 'teams',
    title: 'Forming a great team',
    minutes: 2,
    summary: 'Find complementary skills and agree how you will work in the first half hour.',
    body: [
      { list: [
        'Teams have up to 4 people. Aim for complementary skills: someone to build the core, someone to shape the experience and someone to tell the story.',
        'In the first 30 minutes, agree on the idea, the roles and how you will make decisions.',
        'Write down what "done" means for the demo, then cut scope until it fits the build time.',
        'Be generous with first-timers.',
      ] },
      { p: 'Teammates ranks people whose skills complement yours. A match score is a starting point, not a verdict.' },
    ],
  },
  {
    slug: 'judging',
    title: 'How judging was planned',
    minutes: 2,
    summary: 'The 100-point criteria, the shortlist after code freeze and the finalist demos.',
    body: [
      { p: 'Judges were to score each eligible project out of 100:' },
      { list: JUDGING.rubric.map((item) => `${item.points} points: ${item.label}`) },
      { p: `Code was to freeze at ${FORMATS.A.codeFreeze} on Sunday, and submissions were to close at ${FORMATS.A.submissionsClose}. After the judges had screened every submission, up to ${JUDGING.finalists} finalists would have gone through to the demos at ${FORMATS.A.demos}. Each finalist was to have a ${JUDGING.slotMinutes}-minute slot: ${JUDGING.slot.map((part) => `${part.minutes} minute${part.minutes > 1 ? 's' : ''} of ${part.label === 'Transition' ? 'changeover' : part.label === 'Q&A' ? 'questions' : 'demo'}`).join(', ')}.` },
      { p: JUDGING.status },
    ],
  },
  {
    slug: 'demo',
    title: 'Your three-minute demo',
    minutes: 2,
    summary: 'A simple structure and the habits that keep a live demo safe.',
    body: [
      { list: ['0:00–0:30: the problem, in one sentence, for one user.', '0:30–2:30: the product working. Live beats slides.', '2:30–3:00: what comes next, and what you need.'] },
      { h: 'Make it robust' },
      { list: ['Rehearse on the device you will present with.', 'Record a backup video in case the network fails.', 'Have your repository link and a one-line description ready for the judges.'] },
    ],
  },
  {
    slug: 'submitting',
    title: 'Preparing a submission',
    minutes: 2,
    summary: 'What each project was to include, and a good list for any hackathon.',
    body: [
      { p: `The event was canceled, so submissions are closed. Code was to freeze at ${FORMATS.A.codeFreeze} on Sunday 13 December (${EVENT.timezoneLabel}), with projects submitted in the app by ${FORMATS.A.submissionsClose}. Each one was to include:` },
      { list: ['Project name and a one-line tagline', 'Your track', 'A clear description: the problem, who it is for and what works today', 'A public GitHub repository link, with the libraries and templates you used listed in the README', 'A demo video link, if you have one', 'Your team members (up to 4)'] },
      { p: 'You can still write up a project in the app as a draft.' },
    ],
  },
];

export const DOCS = [
  {
    slug: 'rules',
    title: 'Official rules',
    summary: 'The short version, kept for the record. The full rules are on the website.',
    body: [
      { p: 'The event was canceled. These were the main points of its official rules, kept here for the record. The full rules are on the website.' },
      { list: [
        'Entry is free and open to everyone. Participants under 18 need a parent or guardian’s signed consent before check-in.',
        `Teams have 1 to ${EVENT.teamMax} members, and a person can be in one team only.`,
        'Build during the event, from 10:00 on Saturday. Working off site in the evening is optional. Open-source libraries, templates and AI tools are fine if your README lists them.',
        `Code freezes at ${FORMATS.A.codeFreeze} on Sunday. Submit a public GitHub repository and a demo link in the app by ${FORMATS.A.submissionsClose}. Late or private submissions are not judged.`,
        `Judges score on four criteria worth 25 points each; up to ${JUDGING.finalists} finalists demo on stage.`,
        'Every prize is paid in VND or goods, never in crypto. Prizes over VND 20 million carry 10% personal income tax, which the payer withholds.',
        'You own what you build. The organizer and sponsors may show your project name, description, screenshots, demo and repository link to report on the event.',
        'Everyone follows the code of conduct.',
      ] },
      { links: [{ label: 'Read the official rules', url: EVENT.rulesUrl }] },
    ],
  },
  {
    slug: 'conduct',
    title: 'Code of conduct',
    summary: 'How everyone at Dragon Connector treats each other.',
    body: [
      { p: 'Dragon Connector is for everyone who wants to build. This code was written for the event, which was canceled, and stays here as a record. To raise a concern now, contact the organizer.' },
      { links: [{ label: 'Contact the organizer', url: EVENT.contactUrl }] },
      { list: [
        'Be respectful and inclusive. Harassment and discrimination of any kind are not tolerated.',
        'Ask before you photograph or record someone, and respect a no.',
        'Look after each other and the venue.',
        'Raise concerns with any organizer or crew member, or at the check-in desk. Reports are handled quickly and discreetly.',
        'If you are in danger, call 113 for the police or 115 for an ambulance first.',
        'Organizers may ask anyone who breaks this code to leave the event.',
      ] },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy and your data',
    summary: 'What this app stores and where.',
    body: INTEGRATIONS.supabase ? [
      { p: 'Dragon Connector keeps what you enter in two places: on this device, so the app works offline, and in your Dragon Connector account, so other builders can reach you. The event was canceled, so you can delete all of it whenever you like: use Delete my data in Settings.' },
      { h: 'Your account' },
      { p: `Your account is anonymous: there is no password or login email. It lives in this browser and is created the first time you save something, message someone or open Teammates. If you clear this browser's data, you lose access to it. Account data is stored by Supabase, hosted in ${INTEGRATIONS.supabase.region}.` },
      { h: 'What goes to your account' },
      { list: [
        'Your waitlist entry (name, email, role and track), if you joined before the waitlist closed.',
        'Your builder profile, registration, pass code and project submission.',
        'Your check-in time, and the messages and teams you take part in.',
      ] },
      { h: 'Who can see it' },
      { list: [
        'The organizers can see everything in the event database, including the waitlist, registrations, submissions, check-ins and messages.',
        'Judges see submitted projects with the team and the names of the people in it. Check-in crew see the name, check-in status and access needs that go with a pass they scan.',
        'Other builders see your profile only if you choose "Show my profile to other builders", or once you message them or join the same team.',
        'Messages are visible to the people in that conversation and to the organizers.',
        'Messages to sample profiles and the Dragon Guide, your tasks, saved sessions and XP stay on this device.',
      ] },
      { h: 'Deleting your data' },
      { p: 'Delete my data in Settings removes your profile, registration, submission, check-in, the messages you sent, your team memberships and your waitlist entry, disbands teams you created, deletes the anonymous account itself and clears this device. A waitlist entry sent before you had an account cannot be traced back to you, so ask the organizers to remove it.' },
      { h: 'Visit counts' },
      { p: 'The app counts page visits with Vercel Web Analytics, which uses no cookies and does not identify you.' },
      { p: 'Any reporting about the event shares aggregate numbers only.' },
    ] : [
      { p: 'This app keeps everything you enter on this device only, in your browser\'s storage: your profile, registration, messages, tasks and submission. None of it is sent to the organizers or anyone else.' },
      { p: 'Clearing your browser data, or choosing Reset the app in Settings, deletes it.' },
      { h: 'If you used the app when it had accounts' },
      { p: 'Accounts, messages between builders and live teams ran on an online database until November 2026 and are now switched off. A waitlist entry, profile, registration or message you sent then went to that database. This app can no longer reach it, so it cannot show or delete that copy. To ask about it, contact the organizer.' },
      { links: [{ label: 'Contact the organizer', url: EVENT.contactUrl }] },
      { h: 'Visit counts' },
      { p: 'The app counts page visits with Vercel Web Analytics, which uses no cookies and does not identify you.' },
    ],
  },
  { slug: 'faq', title: 'Frequently asked questions', summary: 'What happened, and what was planned.', faqs: FAQS },
  {
    slug: 'about',
    title: `About ${EVENT.name}`,
    summary: 'The name and the organizer.',
    body: [
      { p: 'Da Nang\'s Dragon Bridge joins the two banks of the Han River. Dragon Connector has a similar purpose: connecting builders, ideas, partners and community. "001" was to be the first edition. It was canceled.' },
      { p: `Organizer: ${EVENT.organizer}.` },
      { p: EVENT.independence },
      { links: [{ label: 'The event website', url: EVENT.siteUrl }, { label: 'Official rules', url: EVENT.rulesUrl }] },
      { p: `News is posted at ${EVENT.handle}.` },
      { links: EVENT.social.map((item) => ({ label: item.name, url: item.url })) },
    ],
  },
];

export const REQUIREMENTS = [
  { group: 'Bring', items: [
    { id: 'laptop', label: 'Laptop and charger' },
    { id: 'phone', label: 'Your phone (an Android phone helps for the Consumer mobile track)' },
    { id: 'power', label: 'An extension lead, if you have one' },
    { id: 'water', label: 'A refillable water bottle' },
    { id: 'headphones', label: 'Headphones' },
  ] },
  { group: 'Accounts', items: [
    { id: 'github', label: 'A GitHub account' },
    { id: 'wallet', label: 'A Solana wallet set up for devnet' },
    { id: 'keys', label: 'Keys for any AI tools you plan to use' },
  ] },
  { group: 'Set-up', items: [
    { id: 'env', label: 'Your development environment, installed and tested (Android Studio or React Native for mobile, Rust and Anchor for programs, Python or Node for AI)' },
    { id: 'guides', label: 'Read the guide for your track' },
  ] },
];

export const SUBMISSION_REQUIREMENTS = [
  'A public GitHub repository link the judges could open',
  'A working demo of the prototype',
  `Code frozen at ${FORMATS.A.codeFreeze} on Sunday and submitted in the app by ${FORMATS.A.submissionsClose}`,
  `Finalists were to present from ${FORMATS.A.demos} on Sunday in a six-minute slot: 3-minute demo, 2-minute Q&A, 1-minute changeover`,
];

// An illustrative floor plan built from the stations in the event's crew plan.
export const MAP_ZONES = [
  { id: 'checkin', label: 'Check-in & wayfinding', lines: ['Check-in'], detail: 'Where builders were to show their check-in pass and ask for directions.', x: 20, y: 300, w: 150, h: 70 },
  { id: 'stage', label: 'Main stage', lines: ['Main stage'], detail: 'For the opening, the finalist demos and the awards.', x: 200, y: 20, w: 400, h: 90 },
  { id: 'floor', label: 'Build floor', lines: ['Build floor'], detail: 'Team tables, where most of the two days would have been spent.', x: 200, y: 140, w: 400, h: 230 },
  { id: 'tech', label: 'Technical desk', lines: ['Tech', 'desk'], detail: 'Help with the network, power and demo displays.', x: 20, y: 20, w: 150, h: 120 },
  { id: 'food', label: 'Food & hydration', lines: ['Food &', 'water'], detail: 'Breakfast and lunch on both days, dinner on Saturday, and water throughout.', x: 630, y: 20, w: 150, h: 170 },
  { id: 'media', label: 'Media & judging', lines: ['Media &', 'judging'], detail: 'Consented media capture and judge support.', x: 630, y: 220, w: 150, h: 150 },
];
