import { html } from '../lib/html.js';
import { icon } from '../lib/icons.js';
import { EVENT, JUDGING, PRIZES, TRACKS } from '../data/event.js';
import { head, questTag } from './common.js';

export default {
  title: () => 'Prizes',
  render(state) {
    return html`<section class="view">
      ${head('Explore', 'Prizes', 'The prize plan: where prizes were to come from, how they were to be paid and how projects were to be judged.')}
      <div class="card accent">
        <div class="card-head"><div class="stack" style="gap:4px"><p class="eyebrow">Canceled</p><h2>Where the prizes were to come from</h2></div>${questTag(state, 'prizes')}</div>
        <ul class="prize-list">${PRIZES.categories.map((item) => html`<li><strong>${item.title}</strong><span>${item.from}</span></li>`)}</ul>
        <a class="btn" href="#/sponsors">See the sponsor tiers ${icon('arrow')}</a>
      </div>
      <div class="notice"><strong>About the prizes.</strong><ul>${PRIZES.notes.map((note) => html`<li>${note}</li>`)}</ul></div>
      <div class="card">
        <h2>How judging was planned</h2>
        <ol class="rubric">${JUDGING.rubric.map((item) => html`<li><strong>${item.points}</strong><span>${item.label}</span></li>`)}</ol>
        <p class="muted">Up to ${JUDGING.finalists} finalists were each to get a ${JUDGING.slotMinutes}-minute slot: ${JUDGING.slot.map((part) => `${part.minutes} min ${part.label === 'Q&A' ? 'questions' : part.label.toLowerCase()}`).join(', ')}.</p>
        <p class="small-print">${JUDGING.status}</p>
      </div>
      <div class="card">
        <h2>The planned tracks</h2>
        <div class="grid cols-3">${TRACKS.map((track) => html`<div class="stack" style="gap:6px"><h3>${track.title}</h3><p class="muted">${track.description}</p><p class="small-print">Output: ${track.output}</p></div>`)}</div>
      </div>
      <p class="small-print">${EVENT.independence}</p>
    </section>`;
  },
};
