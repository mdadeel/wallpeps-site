/* ============================================================
   Wallpeps · assets/app.js
   Progressive only. Every page works with JavaScript disabled.
   1. Footer year
   2. Placeholder panel while a wallpaper file is missing from /img/
   3. Email form guard: the action is a TODO placeholder, so nothing
      is sent, stored or pretended.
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
  if (!form) { return; }
  var msg = document.querySelector('[data-signup-note]');
  form.addEventListener('submit', function (event) {
    var action = form.getAttribute('action') || '';
    if (action.indexOf('TODO') !== -1) {
      event.preventDefault();
      if (msg) { msg.hidden = false; }
    }
  });
})();
