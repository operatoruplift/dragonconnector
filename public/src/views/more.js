import { html } from '../lib/html.js';
import { icon } from '../lib/icons.js';
import { head } from './common.js';
import { registrationOpen } from '../lib/gates.js';
import { EVENT } from '../data/event.js';

/** One way in: the waitlist, or registration once it opens (or preview mode unlocks it). */
const getIn = (state) => (registrationOpen(state) ? ['register', 'pen', 'Register', 'The registration form'] : ['waitlist', 'list', 'Waitlist', state.waitlist ? 'See or delete your entry' : 'Closed']);

const GROUPS = [
  { title: 'Journey', items: [
    getIn,
    ['checkin', 'scan', 'Check-in', 'Your pass and its QR code'],
    ['submit', 'upload', 'Submit', 'Write up a project'],
  ] },
  { title: 'Explore', items: [
    ['schedule', 'calendar', 'Schedule', 'Both days, as planned'],
    ['guides', 'book', 'Guides', 'Tracks, teams and demos'],
    ['docs', 'doc', 'Docs', 'Rules, conduct and FAQ'],
    ['requirements', 'checklist', 'Requirements', 'What builders were to bring'],
    ['map', 'map', 'Venue map', 'How the room was to work'],
    ['prizes', 'trophy', 'Prize plan', 'Planned prizes and judging'],
    ['sponsors', 'handshake', 'Sponsors', 'The tiers, as planned'],
  ] },
  { title: 'You', items: [
    ['profile', 'user', 'Profile', 'How teammates see you'],
    ['settings', 'settings', 'Settings', 'Install, preview and data'],
  ] },
];

export default {
  title: () => 'More',
  render(state) {
    return html`<section class="view">
      ${head('Dragon Connector', 'Everything else', 'Every section of the app in one place.')}
      ${GROUPS.map((group) => html`<section class="stack"><h2>${group.title}</h2><div class="tiles">${group.items.map((item) => (typeof item === 'function' ? item(state) : item)).map(([route, name, title, detail]) => html`<a class="tile" href="#/${route}">${icon(name)}<strong>${title}</strong><span>${detail}</span></a>`)}</div></section>`)}
      <section class="stack"><h2>Follow ${EVENT.handle}</h2><div class="row">${EVENT.social.map((item) => html`<a class="btn small" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.name} ${icon('external')}</a>`)}</div></section>
    </section>`;
  },
};
