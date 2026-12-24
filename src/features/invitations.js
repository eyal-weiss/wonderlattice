/* One creative invitation per room visit. Links and trail entries name ideas by stable, language-independent keys. */
(() => {
  'use strict';
  const W = Wonderlattice;
  const { $ } = W;
  const memory = new Map();

  // Draw uniformly from the unseen cards. On the first draw of a new round, avoid the card just shown.
  function draw(room, keys, previous, requested) {
    const key = 'wonderlattice.invitations.v1.' + room;
    let seen = memory.get(key);
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(saved)) seen = saved.filter((k) => keys.includes(k));
    } catch {
      // A blocked or corrupt store costs only the previous visit's history.
    }
    seen ??= [];
    const last = previous ?? seen.at(-1);
    // Count a specific shared or saved idea as seen, even if it was the last unseen one.
    if (!requested && keys.every((k) => seen.includes(k))) seen = [];
    if (requested) seen = seen.filter((k) => k !== requested);
    const remaining = keys.filter((k) => !seen.includes(k));
    const pool = remaining.length > 1 ? remaining.filter((k) => k !== last) : remaining;
    const next = requested ?? pool[Math.floor(Math.random() * pool.length)];
    seen.push(next);
    memory.set(key, seen);
    try {
      localStorage.setItem(key, JSON.stringify(seen));
    } catch {
      // The in-memory round still works.
    }
    return next;
  }

  let current, active;

  // Only the visitor's words belong in the editor. Recompute the separate settings
  // preview at copy time too, even if it was offscreen while the scene changed.
  function refresh(id) {
    if (id !== active?.id || !$('invite-details').open) return '';
    const settings = $('invite-settings');
    settings.hidden = !$('invite-include').checked;
    if (settings.hidden) return '';
    const heading = W.text('app').invitation.settings.replace('{room}', active.name);
    settings.textContent = [heading, active.invitationStart(W.stage.settingsFor(id))].join('\n');
    return settings.textContent;
  }

  function leave() {
    active = current = null;
    $('invitation').hidden = true;
    $('invite-guide').hidden = true;
    $('invite-prompt').value = '';
  }

  function show(room, host, requested) {
    const t = W.text(room.id);
    const ideas = t.invitations;
    if (!ideas) return;
    active = room;
    const card = $('invitation');
    const guide = $('invite-guide');
    const drawing = host.closest('main').querySelector('.drawing');
    const explore = $('invite-explore');
    const jump = $('invite-try');
    const details = $('invite-details');
    const input = $('invite-prompt');
    const keys = Object.keys(ideas);
    const ui = W.text('app').invitation;
    const pinned = keys.includes(requested);
    const past = [];
    const drafts = new Map();
    host.before(card);
    drawing.append(guide);
    card.hidden = false;
    for (const key of ['label', 'another', 'previous', 'ai', 'hint', 'copy', 'keep', 'share'])
      $('invite-' + key).textContent = ui[key];
    $('invite-settings-label').textContent = ui.include;
    $('invite-include').checked = true;
    $('invite-close').setAttribute('aria-label', ui.hide);
    $('invite-share').hidden = !W.isWeb();
    $('invite-another').hidden = keys.length < 2;
    jump.textContent = t.tryHere ?? ui.try;

    function expand(open) {
      $('invite-activity').hidden = $('invite-tools').hidden = !open;
      explore.setAttribute('aria-expanded', String(open));
      explore.textContent = open ? ui.close : ui.explore;
      jump.hidden = !open || !!room.awayIdeas?.includes(current);
      explore.classList.toggle('primary', !open);
      if (!open) {
        guide.hidden = true;
        details.open = false;
      }
    }

    function display(key) {
      current = key;
      const [question, action, choice] = ideas[key];
      $('invite-question').textContent = question;
      $('invite-action').textContent = $('invite-reminder').textContent = action;
      $('invite-choice').textContent = choice;
      $('invite-previous').disabled = !past.length;
      const custom = t.invitationPrompts?.[key];
      const intro = [ui.intro.replace('{room}', t.name), t.invitationContext ?? t.subtitle ?? t.tagline].join('\n');
      const activity = [ui.tryIdea, custom?.[0] ?? [question, action].join('\n')].join('\n');
      // The editable public link must work from offline files and never include visitor settings.
      const lang = encodeURIComponent(W.lang);
      const roomId = encodeURIComponent(room.id);
      const url = `https://wonderlattice.com/room/${roomId}/?lang=${lang}#room=${roomId}&idea=${encodeURIComponent(key)}`;
      input.value = drafts.get(key) ?? [intro, activity, choice, custom?.[1] ?? ui.prompt, url].join('\n\n');
      expand(false);
    }

    display(draw(room.id, keys, null, pinned ? requested : null));
    if (pinned)
      requestAnimationFrame(() => {
        if (current === requested && !card.hidden) card.scrollIntoView({ block: 'center' });
      });
    $('invite-another').onclick = () => {
      past.push(current);
      display(draw(room.id, keys, current));
    };
    $('invite-previous').onclick = () => {
      display(past.pop());
      if (!past.length) $('invite-another').focus({ preventScroll: true });
    };
    explore.onclick = () => {
      const opening = $('invite-activity').hidden;
      expand(opening);
      if (opening) card.scrollIntoView({ block: 'nearest' });
    };
    jump.onclick = () => {
      guide.hidden = false;
      $('invite-reminder').focus({ preventScroll: true });
      drawing.closest('.workspace').scrollIntoView({ block: 'start' });
    };
    $('invite-close').onclick = () => {
      guide.hidden = true;
      const target = drawing.querySelector('canvas[tabindex], .transport button');
      target?.focus({ preventScroll: true });
    };
    // Nothing in drafts is persisted or included in a trail entry or shared link.
    input.oninput = () => drafts.set(current, input.value);
    details.ontoggle = $('invite-include').onchange = () => refresh(room.id);
    const copy = (text, description) => W.copyText(text, { copied: ui.copied, description });
    $('invite-copy').onclick = () => copy([input.value, refresh(room.id)].filter(Boolean).join('\n\n'), ui.copy);
    $('invite-share').onclick = () => {
      const q = W.app.params();
      q.set('idea', current);
      copy(W.shareLink(q, W.includeLanguage()), ui.share);
    };
    $('invite-keep').onclick = () => {
      const [question, , choice] = ideas[current];
      WonderlatticeTrail.capture({ key: current, question, choice });
    };
  }

  W.invitations = {
    show,
    leave,
    refresh,
    get key() {
      return current;
    },
  };
})();
