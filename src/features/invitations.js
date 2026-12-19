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

  let current;

  function show(room, host, requested) {
    const card = $('invitation');
    const dialog = $('invitation-dialog');
    current = null;
    card.hidden = true;
    const t = W.text(room.id);
    const ideas = t.invitations;
    if (!ideas) return;
    const keys = Object.keys(ideas);
    const ui = W.text('app').invitation;
    const pinned = keys.includes(requested);
    const past = [];
    const drafts = new Map();
    host.before(card);
    card.hidden = false;
    for (const key of ['label', 'explore', 'another', 'previous', 'try', 'ai', 'hint', 'copy', 'keep', 'share'])
      $('invite-' + key).textContent = ui[key];
    $('invite-close').setAttribute('aria-label', ui.close);
    $('invite-share').hidden = !W.isWeb();
    $('invite-another').hidden = keys.length < 2;

    function display(key) {
      current = key;
      $('invite-question').textContent = ideas[key][0];
      $('invite-previous').disabled = !past.length;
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
    $('invite-previous').onclick = () => display(past.pop());

    const input = $('invite-prompt');
    $('invite-explore').onclick = () => {
      const [question, action, choice] = ideas[current];
      $('invite-title').textContent = question;
      $('invite-action').textContent = action;
      $('invite-details').open = false;
      $('invite-status').textContent = '';
      const start = room.invitationStart(W.stage.settingsFor(room.id));
      input.value = drafts.get(current) ?? [question, choice, action, start, ui.prompt].join('\n\n');
      dialog.showModal();
      dialog.scrollTop = 0;
    };
    // Edits stay in this visit only. Neither the shared link nor My trail includes them.
    input.oninput = () => drafts.set(current, input.value);
    async function copy(text, description) {
      await W.copyText(text, { copied: ui.copied, description });
      if (!$('copy-dialog').open) $('invite-status').textContent = ui.copied;
    }
    $('invite-copy').onclick = () => copy(input.value, ui.copy);
    $('invite-share').onclick = () => {
      const q = W.app.params();
      q.set('idea', current);
      copy(W.shareLink(q, W.includeLanguage()), ui.share);
    };
    $('invite-keep').onclick = () => {
      dialog.close();
      WonderlatticeTrail.capture({ key: current, question: ideas[current][0] });
    };
  }

  W.invitations = {
    show,
    get key() {
      return current;
    },
  };
})();
