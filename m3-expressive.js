// Material 3 Expressive structure layer for Snake 3D.
// Adds the expressive hero shape, search bar clear action, filter chips,
// button group and split PLAY button without changing game logic.
// Icons are hand drawn in code. No AI graphics, no emoji icons.
(function () {
  var card = document.querySelector('#overlay .card');
  if (!card) return;

  var h1 = card.querySelector('h1');
  if (h1 && !card.querySelector('.m3e-hero')) {
    var hero = document.createElement('div');
    hero.className = 'm3e-hero';
    hero.innerHTML =
      '<div class="m3e-shape" aria-hidden="true">' +
      '<svg viewBox="0 0 64 64" role="img">' +
      '<path d="M14 42 Q10 24 28 18 Q34 8 46 14 Q58 20 52 32 Q58 44 46 50 Q34 58 24 50 Q14 52 14 42Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="44" cy="24" r="3.5" fill="currentColor"/>' +
      '<path d="M20 44 Q30 38 38 44" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M50 18 L58 12 M52 24 L60 24" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>' +
      '</svg></div><div class="m3e-hero-text"></div>';
    card.insertBefore(hero, h1);
    var text = hero.querySelector('.m3e-hero-text');
    h1.textContent = 'Snake 3D';
    text.appendChild(h1);
    var sub = document.createElement('div');
    sub.className = 'm3e-subtitle';
    sub.textContent = 'Antler & Paw Labs';
    text.appendChild(sub);
  }

  var search = document.getElementById('modesearch');
  if (search && !search.parentElement.classList.contains('m3e-search')) {
    search.placeholder = 'Search handcrafted modes';
    search.setAttribute('aria-label', 'Search handcrafted modes');
    var wrap = document.createElement('div');
    wrap.className = 'm3e-search';
    search.parentElement.insertBefore(wrap, search);
    wrap.appendChild(search);
    var clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'm3e-clear';
    clear.textContent = '×';
    clear.setAttribute('aria-label', 'Clear search');
    clear.addEventListener('click', function () {
      search.value = '';
      search.dispatchEvent(new Event('input', { bubbles: true }));
      search.focus();
    });
    wrap.appendChild(clear);

    var filter = document.getElementById('browsefilter');
    if (filter) {
      var chips = document.createElement('div');
      chips.className = 'm3e-chips';
      chips.setAttribute('role', 'group');
      chips.setAttribute('aria-label', 'Browse filter chips');
      Array.prototype.forEach.call(filter.options, function (opt) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'm3e-chip';
        chip.dataset.value = opt.value;
        chip.textContent = opt.textContent.replace(/^[^\w]+/, '').trim();
        chip.setAttribute('aria-pressed', filter.value === opt.value ? 'true' : 'false');
        chip.addEventListener('click', function () {
          filter.value = opt.value;
          filter.dispatchEvent(new Event('change', { bubbles: true }));
          syncChips();
        });
        chips.appendChild(chip);
      });
      wrap.insertAdjacentElement('afterend', chips);
      function syncChips() {
        chips.querySelectorAll('.m3e-chip').forEach(function (chip) {
          chip.setAttribute('aria-pressed', filter.value === chip.dataset.value ? 'true' : 'false');
        });
      }
      filter.addEventListener('change', syncChips);
    }
  }

  var inf = document.getElementById('infinfo');
  var random = document.getElementById('infbtn');
  var motd = document.getElementById('motdbtn');
  if (inf && random && motd && !inf.querySelector('.m3e-group')) {
    var group = document.createElement('div');
    group.className = 'm3e-group';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Mode shortcuts button group');
    inf.appendChild(group);
    random.textContent = 'Random mode';
    motd.textContent = 'Mode of the Day';
    group.appendChild(random);
    group.appendChild(motd);
  }

  var start = document.getElementById('start');
  if (start && !start.parentElement.classList.contains('m3e-split')) {
    var split = document.createElement('div');
    split.className = 'm3e-split';
    start.parentElement.insertBefore(split, start);
    split.appendChild(start);
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'm3e-split-toggle';
    toggle.textContent = '⌄';
    toggle.setAttribute('aria-label', 'More play options');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (!open && random) random.focus();
      if (!open && inf) inf.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    split.appendChild(toggle);
  }

  // Strip leading emoji used as icons from static controls. Mode names
  // generated later keep their text, selection is shown by shape and check.
  document.querySelectorAll('#controls button, #pause button, .metarow button, #modepager button')
    .forEach(function (button) {
      button.textContent = button.textContent.replace(/^[^\w▶↻◀]+/, '').trim();
    });
  function stripModeIcons(root) {
    root.querySelectorAll('.modes button, #pause button, #controls button').forEach(function (button) {
      var clean = button.textContent.replace(/^[^\w]+/, '').trim();
      if (clean && clean !== button.textContent) button.textContent = clean;
    });
  }
  stripModeIcons(document);
  new MutationObserver(function () { stripModeIcons(document); })
    .observe(document.body, { childList: true, subtree: true, characterData: true });

  var pauseTitle = document.querySelector('#pause h1');
  if (pauseTitle) pauseTitle.textContent = 'Paused';
})();
