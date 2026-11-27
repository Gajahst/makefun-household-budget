// Guides: the list of articles and a reading page for each one.
import { guides } from '../guides-content.js';
import { esc } from '../format.js';

export function render(slug) {
  const g = slug && guides.find((x) => x.slug === slug);
  if (g) {
    const i = guides.indexOf(g);
    const next = guides[(i + 1) % guides.length];
    return `
    <p><a href="#/guides">← All guides</a></p>
    <article class="card article">
      <h1>${esc(g.title)}</h1>
      <p style="color:var(--muted)">${g.minutes} min read</p>
      ${g.body}
    </article>
    <p style="margin-top:16px">Next: <a href="#/guides/${next.slug}">${esc(next.title)} →</a></p>`;
  }
  return `
  <div class="page-head">
    <div><h1>Guides</h1>
    <p>Short, practical reading for running a household's money, each linked to the tool that puts it into practice.</p></div>
  </div>
  <section class="grid g3">${guides.map((x) => `
    <a class="card" href="#/guides/${x.slug}" style="text-decoration:none;color:inherit;display:block">
      <span class="tag">${x.minutes} min read</span>
      <h2 style="margin-top:8px">${esc(x.title)}</h2>
      <p style="color:var(--muted);margin:0">${esc(x.summary)}</p>
    </a>`).join('')}
  </section>`;
}
