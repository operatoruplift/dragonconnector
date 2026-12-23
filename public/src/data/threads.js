// Conversations every new installation starts with. Once the app reaches the event service, the
// organizers' published announcements join the cancellation.
import { EVENT } from './event.js';

/** The cancellation, dated when the app and the website first said so. */
export const CANCELLATION = {
  id: 'canceled',
  from: 'organizers',
  at: Date.parse('2026-12-18T20:53:00+07:00'),
  text: `${EVENT.name} · ${EVENT.edition} was canceled. The hackathon planned for ${EVENT.dateLabel} did not take place. Thank you for joining. The app stays open to explore, and questions can go to the organizers.`,
};

/**
 * Put the cancellation among the announcements, once, by date, unless the organizers have posted their
 * own. Earlier posts about joining stay as history above it, so they never read as the latest news.
 */
export function announceCancellation(thread) {
  if (!EVENT.canceled || thread.messages.some((message) => message.id === CANCELLATION.id || /\bcancell?ed\b/i.test(message.text))) return;
  // Someone who had read everything so far has one new announcement, not all of them again.
  if (thread.readAt == null && !thread.unread) thread.readAt = Math.max(0, ...thread.messages.map((message) => message.at));
  thread.messages = [...thread.messages, { ...CANCELLATION }].sort((a, b) => a.at - b.at);
  thread.unread = (thread.unread || 0) + 1;
}

export function seedThreads() {
  const announcements = { id: 'announcements', kind: 'announcements', title: 'Announcements', subtitle: 'From the organizers', readOnly: true, unread: 0, messages: [] };
  announceCancellation(announcements);
  return [
    announcements,
    {
      id: 'guide',
      kind: 'guide',
      title: 'Dragon Guide',
      subtitle: 'Ask anything about the event',
      unread: 1,
      messages: [
        { id: 'g1', from: 'guide', at: CANCELLATION.at, text: 'Xin chào! I am the Dragon Guide. The event was canceled, but you can still ask me what was planned: the dates, the venue, teams, judging, prizes or anything else in the app.' },
      ],
    },
  ];
}
