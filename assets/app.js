/* ============================================================
   Wallpeps · assets/app.js
   Progressive only. Every page works with JavaScript disabled.
   1. Footer year
   2. Placeholder panel while a wallpaper file is missing from /img/
   3. Signup form guard: the action is a TODO placeholder, so nothing
      is sent, stored or pretended.
   4. Client-side search & category chip filtering
   ============================================================ */
(function () {
  'use strict';

  /* 1. Footer year */
  var year = String(new Date().getFullYear());
  var slots = document.querySelectorAll('[data-year]');
  Array.prototype.forEach.call(slots, function (el) { el.textContent = year; });

  /* 2. Missing wallpaper file -> show the flat placeholder panel */
  var imgs = document.querySelectorAll('.wp-frame img, .coll-art img, .hero-art img');
  function flag(img) {
    var box = img.parentElement;
    if (box) { box.classList.add('is-pending'); }
  }
  Array.prototype.forEach.call(imgs, function (img) {
    if (img.complete && img.naturalWidth === 0) { flag(img); }
    img.addEventListener('error', function () { flag(img); });
  });

  /* 3. Signup form: not wired up yet */
  var form = document.querySelector('[data-signup]');
  if (form) {
    var msg = document.querySelector('[data-signup-note]');
    form.addEventListener('submit', function (event) {
      var action = form.getAttribute('action') || '';
      if (action.indexOf('TODO') !== -1) {
        event.preventDefault();
        if (msg) { msg.hidden = false; }
      }
    });
  }

  /* 4. Client-side search & category chip filtering */
  var searchInput = document.querySelector('[data-filter-input]');
  var chips = document.querySelectorAll('[data-filter-chip]');
  var cards = document.querySelectorAll('[data-wp-card]');
  var countEl = document.querySelector('[data-wp-count]');
  var activeCategory = 'all';

  function applyFilter() {
    if (!cards.length) { return; }
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var visible = 0;

    Array.prototype.forEach.call(cards, function (card) {
      var cat = (card.getAttribute('data-category') || '').toLowerCase();
      var text = (card.getAttribute('data-tags') || card.textContent || '').toLowerCase();
      var matchesCat = activeCategory === 'all' || cat === activeCategory;
      var matchesQuery = !query || text.indexOf(query) !== -1;
      var show = matchesCat && matchesQuery;

      card.classList.toggle('is-hidden', !show);
      if (show) { visible += 1; }
    });

    if (countEl) {
      countEl.textContent = visible + (visible === 1 ? ' wallpaper' : ' wallpapers');
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilter);
  }

  if (chips.length) {
    Array.prototype.forEach.call(chips, function (chip) {
      chip.addEventListener('click', function () {
        activeCategory = (chip.getAttribute('data-filter-chip') || 'all').toLowerCase();
        Array.prototype.forEach.call(chips, function (c) {
          c.classList.toggle('is-active', c === chip);
        });
        applyFilter();
      });
    });
  }
})();
