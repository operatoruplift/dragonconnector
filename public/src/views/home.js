import { html } from '../lib/html.js';
import { icon } from '../lib/icons.js';
import { BADGES, QUESTS, earnedBadges, levelFor, nextQuest, xpOf } from '../lib/game.js';
import { checkInOpen, formatOf, registrationOpen, submissionsOpen } from '../lib/gates.js';
import { EVENT } from '../data/event.js';
import { connectCard, liveMode } from './common.js';

// The participant journey, in the order people were to move through it. Getting in is one step: the
// waitlist, or registration once it opens (or preview mode unlocks it).
export const JOURNEY = [
  { id: 'waitlist', title: 'The waitlist', detail: 'If you joined it, your entry is here to see or delete.', route: 'waitlist', quest: 'waitlist', gate: 'waitlist', show: (state) => !registrationOpen(state) },
  { id: 'register', title: 'Register', detail: 'The form builders were to fill in.', route: 'register', quest: 'register', show: (state) => registrationOpen(state) },
  { id: 'onboard', title: 'Onboard and take the tour', detail: 'Learn the app and build your profile.', action: 'start-tour', quest: 'tour' },
  { id: 'checkin', title: 'Check in at the venue', detail: 'A pass with a QR code for the check-in desk.', route: 'checkin', quest: 'checkin', gate: 'checkin' },
  { id: 'team', title: 'Find teammates', detail: 'Match on skills, tracks and goals.', route: 'team', quest: 'team' },
  { id: 'connect', title: 'Message your crew', detail: 'Send an intro and plan together.', route: 'inbox', quest: 'intro' },
  { id: 'submit', title: 'Submit your project', detail: 'You can still write one up as a draft.', route: 'submit', quest: 'submit', gate: 'submit' },
];

// The event's own steps, and when each is closed.
const CLOSED = {
  waitlist: () => EVENT.canceled,
  checkin: (state, now) => !checkInOpen(state, now),
  submit: (state, now) => !submissionsOpen(state, now),
};
const isLocked = (state, step, now) => !state.quests[step.quest] && Boolean(CLOSED[step.gate]?.(state, now));

const EXPLORE = [
  { route: 'schedule', icon: 'calendar', title: 'Schedule', detail: 'Both days, as planned', quest: 'plan' },
  { route: 'quests', icon: 'quest', title: 'Quests & tasks', detail: 'Every XP reward in one list' },
  { route: 'guides', icon: 'book', title: 'Guides', detail: 'Tracks, teams and demos', quest: 'all-guides' },
  { route: 'docs', icon: 'doc', title: 'Docs', detail: 'Rules, conduct and FAQ', quest: 'rules' },
  { route: 'requirements', icon: 'checklist', title: 'Requirements', detail: 'What builders were to bring', quest: 'checklist' },
  { route: 'map', icon: 'map', title: 'Venue map', detail: 'How the room was to work', quest: 'map' },
  { route: 'prizes', icon: 'trophy', title: 'Prize plan', detail: 'Planned prizes and judging', quest: 'prizes' },
  { route: 'sponsors', icon: 'handshake', title: 'Sponsors', detail: 'The tiers, as planned', quest: 'sponsors' },
];

export const journeyFor = (state) => JOURNEY.filter((step) => step.show?.(state) ?? true);

function journeyStep(state, step, index, current, ctx) {
  const done = Boolean(state.quests[step.quest]);
  const locked = isLocked(state, step, ctx.now());
  const status = done ? 'done' : locked ? 'locked' : step.id === current ? 'current' : '';
  const quest = QUESTS.find((item) => item.id === step.quest);
  const cta = step.action
    ? html`<button type="button" class="btn small${status === 'current' ? ' primary' : ''}" data-action="${step.action}">${done ? 'Replay the tour' : 'Start the tour'}</button>`
    : html`<a class="btn small${status === 'current' ? ' primary' : ''}" href="#/${step.route}">${done || locked ? 'Open' : 'Go'} ${icon('arrow')}</a>`;
  return html`<li class="step ${status}">
    <span class="node">${done ? icon('check') : locked ? icon('lock') : String(index + 1).padStart(2, '0')}</span>
    <div class="step-body">
      <div class="row"><span class="step-title">${step.title}</span>${done ? html`<span class="pill done">Done</span>` : html`<span class="xp">+${quest.xp} XP</span>`}${locked ? html`<span class="pill">Closed</span>` : ''}</div>
      <p class="muted">${step.detail}</p>
      <div class="row">${cta}</div>
    </div>
  </li>`;
}

export default {
  title: () => 'Your quest',
  render(state, params, ctx) {
    const xp = xpOf(state);
    const level = levelFor(xp);
    const format = formatOf(state);
    const done = QUESTS.filter((quest) => state.quests[quest.id]).length;
    const badges = earnedBadges(state);
    const journey = journeyFor(state);
    const current = journey.find((step) => !state.quests[step.quest] && !isLocked(state, step, ctx.now()))?.id;
    const next = nextQuest(state);
    const name = state.profile.name.trim().split(/\s+/)[0];
    return html`<section class="view">
      <header class="view-head"><p class="eyebrow">${EVENT.edition} · ${EVENT.status}</p><h1 tabindex="-1">${name ? `Welcome back, ${name}` : 'Your quest begins'}</h1>
        <p class="lede">The event was canceled, so its own steps are closed. The rest of the app is open, and its quests still earn XP.</p></header>

      <div class="hero" data-tour="level">
        <div class="hero-top">
          <div class="level-badge"><strong>${level.number}</strong><span>Level</span></div>
          <div class="stack" style="gap:6px;flex:1">
            <p class="eyebrow">${level.name}</p>
            <div class="meter" role="progressbar" aria-label="Progress to the next level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(level.progress * 100)}"><span style="width:${Math.round(level.progress * 100)}%"></span></div>
            <p class="small-print">${level.next ? `${level.next.min - xp} XP to ${level.next.name}` : 'Top level reached. You are a Dragon.'}</p>
          </div>
        </div>
        <div class="stats"><div class="stat"><strong>${xp}</strong><span>XP earned</span></div><div class="stat"><strong>${done}/${QUESTS.length}</strong><span>Quests done</span></div><div class="stat"><strong>${badges.length}/${BADGES.length}</strong><span>Badges</span></div></div>
      </div>

      <div class="grid cols-2">
        <div class="card">
          <div class="card-head"><p class="eyebrow">What was planned</p><span class="pill">Canceled</span></div>
          <h2>${format.dateLabel}</h2>
          <p class="muted">A free, two-day hackathon in ${EVENT.venue.city}, ${format.hours}. It was canceled and did not take place.</p>
          <div class="row"><a class="btn small" href="#/schedule">${icon('calendar')} Schedule</a><a class="btn small ghost" href="#/docs/faq">Questions</a></div>
        </div>
        ${next ? html`<div class="card accent" data-tour="next">
          <div class="card-head"><p class="eyebrow">Next quest</p><span class="xp">+${next.xp} XP</span></div>
          <h2>${next.title}</h2>
          ${next.hint ? html`<p class="muted">${next.hint}</p>` : html`<p class="muted">Stage: ${next.phase}</p>`}
          <div class="row">${next.id === 'tour' ? html`<button type="button" class="btn primary small" data-action="start-tour">Start the tour</button>` : html`<a class="btn primary small" href="#/${next.route}">Start ${icon('arrow')}</a>`}</div>
        </div>` : done === QUESTS.length
          ? html`<div class="card accent"><p class="eyebrow">All quests complete</p><h2>Legendary.</h2><p class="muted">You have done everything the app can track.</p></div>`
          : html`<div class="card accent"><p class="eyebrow">Every open quest is done</p><h2>Nicely done.</h2><p class="muted">The rest belong to the event, which was canceled. Preview mode in <a href="#/settings">Settings</a> lets you try them on this device.</p></div>`}
      </div>

      ${state.waitlist && EVENT.canceled ? html`<p class="notice"><strong>You joined the waitlist.</strong> The event was canceled, so there is nothing more to do. You can <a href="#/waitlist">see or delete your entry</a>.</p>` : ''}
      ${!EVENT.canceled && liveMode(state, ctx) === 'device' ? connectCard() : ''}

      <section class="card" aria-labelledby="journey-title" data-tour="journey">
        <div class="card-head"><h2 id="journey-title">Your journey</h2><span class="small-print">${journey.filter((step) => state.quests[step.quest]).length} of ${journey.length} steps</span></div>
        <ol class="journey">${journey.map((step, index) => journeyStep(state, step, index, current, ctx))}</ol>
      </section>

      <section class="stack" aria-labelledby="explore-title">
        <h2 id="explore-title">Explore</h2>
        <div class="tiles" data-tour="explore">${EXPLORE.map((tile) => html`<a class="tile" href="#/${tile.route}">${icon(tile.icon)}<strong>${tile.title}</strong><span>${tile.detail}</span>${tile.quest && state.quests[tile.quest] ? html`<span class="pill done">Done</span>` : ''}</a>`)}</div>
      </section>

      <section class="stack" aria-labelledby="badges-title">
        <div class="card-head"><h2 id="badges-title">Badges</h2><a class="small-print" href="#/quests">How to earn them</a></div>
        <div class="badges">${BADGES.map((badge) => {
          const earned = badges.includes(badge);
          return html`<div class="badge${earned ? ' earned' : ''}">${icon(earned ? 'star' : 'lock')}<strong>${badge.title}</strong><small>${badge.detail}</small><span class="sr-only">${earned ? 'Earned' : 'Not earned yet'}</span></div>`;
        })}</div>
      </section>
    </section>`;
  },
};
