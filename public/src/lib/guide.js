// The Dragon Guide answers questions from the event data with simple keyword matching, so it can
// only ever repeat what the app already knows, caveats included. Specific topics come first.
import { EVENT, FORMATS, GATES, JUDGING, TRACKS } from '../data/event.js';

export const TOPICS = [
  { id: 'hello', words: ['hello', 'hi', 'hey', 'xin chào', 'xin chao', 'chào'], answer: () => ({ text: 'Xin chào! The event was canceled, but ask me what was planned: the dates, the venue, teams, judging or prizes.' }) },
  { id: 'canceled', words: ['cancel', 'canceled', 'cancelled', 'cancellation', 'postponed', 'postpone', 'reschedule', 'rescheduled', 'still on', 'still happening', 'going ahead', 'go ahead', 'new date', 'next event', 'next edition'], answer: () => ({ text: `${EVENT.name} · ${EVENT.edition} was canceled. It was planned for ${EVENT.dateLabel} in ${EVENT.venue.city} and did not take place. No new date has been announced. The app stays open to explore.`, links: [{ label: 'Questions', route: 'docs/faq' }] }) },
  { id: 'register', words: ['register', 'registration', 'sign up', 'signup', 'ticket', 'apply', 'waitlist', 'still join'], answer: () => ({ text: 'The event was canceled, so registration and the waitlist are closed. If you joined the waitlist, you can delete your entry there.', links: [{ label: 'Waitlist', route: 'waitlist' }] }) },
  { id: 'submit', words: ['submit', 'submission', 'deadline', 'code freeze', 'upload', 'demo'], answer: () => ({ text: `${GATES.submissions.note} Code was to freeze at ${FORMATS.A.codeFreeze} on Sunday 13 December, with submissions by ${FORMATS.A.submissionsClose}. You can still write up a project in the app as a draft.`, links: [{ label: 'Submission', route: 'submit' }, { label: 'Demo guide', route: 'guides/demo' }] }) },
  { id: 'checkin', words: ['check in', 'check-in', 'checkin', 'pass', 'qr', 'arrive', 'arrival'], answer: () => ({ text: `${GATES.checkIn.note} Your pass still opens in the app, with the QR code the check-in desk would have scanned.`, links: [{ label: 'Check-in pass', route: 'checkin' }] }) },
  { id: 'judging', words: ['judge', 'judging', 'rubric', 'score', 'finalist', 'criteria'], answer: () => ({ text: `Projects were to be scored out of 100: ${JUDGING.rubric.map((item) => `${item.points} for ${item.label.toLowerCase()}`).join(', ')}. Up to ${JUDGING.finalists} finalists would each have had a ${JUDGING.slotMinutes}-minute slot.`, links: [{ label: 'How judging was planned', route: 'guides/judging' }] }) },
  { id: 'prizes', words: ['prize', 'money', 'reward', 'win', 'pool', 'cash', 'bounty'], answer: () => ({ text: `The event was canceled, so no prizes will be awarded. The plan was a grand prize from the Dragon sponsor, track prizes and named prizes, all funded by sponsors. ${EVENT.prizePolicy}`, links: [{ label: 'Prize plan', route: 'prizes' }] }) },
  { id: 'sponsors', words: ['sponsor', 'partner', 'company', 'companies', 'support'], answer: () => ({ text: 'The event was canceled, so there is nothing to sponsor. The Sponsors page keeps the four tiers as they were planned.', links: [{ label: 'Sponsors', route: 'sponsors' }] }) },
  { id: 'team', words: ['team', 'teammate', 'cofounder', 'co-founder', 'founder', 'group', 'match'], answer: () => ({ text: `Teams could have up to ${EVENT.teamMax} people. Accounts are switched off, so Teammates shows sample profiles only: it ranks them by how well they complement you, with the reasons.`, links: [{ label: 'Teammates', route: 'team' }] }) },
  { id: 'venue', words: ['venue', 'where', 'location', 'address', 'swinburne', 's-talent', 'cafe', 'rooftop', 'campus', 'room'], answer: () => ({ text: `The planned venue was ${EVENT.venue.name} in ${EVENT.venue.city}. ${EVENT.venue.alternative} The event was canceled.`, links: [{ label: 'Venue map', route: 'map' }] }) },
  { id: 'food', words: ['food', 'meal', 'lunch', 'dinner', 'breakfast', 'catering', 'eat'], answer: () => ({ text: 'The plan included breakfast and lunch on both days, and dinner on Saturday.', links: [{ label: 'Schedule', route: 'schedule' }] }) },
  { id: 'overnight', words: ['overnight', 'sleep', 'accommodation', 'hotel', 'stay', 'travel', 'evening', 'night'], answer: () => ({ text: `Both days were planned as daytime only: the venue was to close at ${FORMATS.A.close}, with no overnight building on site. Accommodation and travel were not included.` }) },
  { id: 'cost', words: ['cost', 'price', 'fee', 'free', 'pay'], answer: () => ({ text: 'It was planned as free to attend, with meals included: breakfast and lunch on both days, and dinner on Saturday.' }) },
  { id: 'bring', words: ['bring', 'requirement', 'laptop', 'need', 'prepare', 'setup', 'set up'], answer: () => ({ text: 'Builders were asked to bring a laptop, charger and phone, with GitHub, a devnet wallet and their development tools set up. The Requirements checklist has the full list.', links: [{ label: 'Requirements', route: 'requirements' }] }) },
  { id: 'xp', words: ['xp', 'level', 'quest', 'badge', 'points', 'game'], answer: () => ({ text: 'Every quest earns XP, and XP raises your level from Hatchling to Dragon. Badges mark milestones. The full list is in Quests & tasks.', links: [{ label: 'Quests & tasks', route: 'quests' }] }) },
  { id: 'tracks', words: ['track', 'solana', 'mobile', 'ai', 'web3', 'university', 'student'], answer: () => ({ text: `Three tracks were planned: ${TRACKS.map((track) => track.title).join(', ')}. The guides explain what each one was about.`, links: [{ label: 'Guides', route: 'guides' }] }) },
  { id: 'schedule', words: ['schedule', 'agenda', 'programme', 'program', 'time', 'session'], answer: () => ({ text: `The plan was two days, ${FORMATS.A.hours}, with ${FORMATS.A.buildLabel}. Code was to freeze at ${FORMATS.A.codeFreeze} on Sunday, with the finalist demos from ${FORMATS.A.demos}. The event was canceled.`, links: [{ label: 'Schedule', route: 'schedule' }] }) },
  { id: 'dates', words: ['date', 'when', 'day', 'december', 'month', 'start', 'saturday', 'sunday', 'weekend'], answer: () => ({ text: `${EVENT.name} was planned for ${FORMATS.A.dateLabel}. It was canceled and did not take place.`, links: [{ label: 'Schedule', route: 'schedule' }] }) },
];

const FALLBACK = { text: 'I can help with what was planned: the dates, the venue, teams, tracks, judging, prizes and the schedule. I can also explain how XP works. Try one of the suggested questions below.', links: [] };

// Whole words and phrases (plurals too), so "ai" does not match "email" and "hi" does not match "this".
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const mentions = (text, word) => new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRegExp(word)}(e?s)?($|[^\\p{L}\\p{N}])`, 'iu').test(text);

export function answer(question) {
  const text = String(question).toLowerCase();
  const topic = TOPICS.find((item) => item.words.some((word) => mentions(text, word)));
  return topic ? { topic: topic.id, links: [], ...topic.answer() } : { topic: 'fallback', ...FALLBACK };
}

export const QUICK_QUESTIONS = ['Is it still on?', 'Where was the venue?', 'What were the prizes?', 'How was judging planned?', 'How does XP work?'];
