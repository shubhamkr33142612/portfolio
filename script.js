/* Shubham Yadav — withshubham.com
   Small progressive enhancements. No dependencies. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Current year in footer */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Reveal-on-scroll */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if (!('IntersectionObserver' in window) || reduceMotion) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -7% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { revealObserver.observe(el); });
    }
  }

  /* Scroll spy for rail + mobile nav */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.rail-nav a[href^="#"], .mobile-nav a[href^="#"]'));

  function setActive(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', active);
      if (active) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  var ticking = false;
  function updateActive() {
    ticking = false;
    if (!sections.length) return;
    var marker = window.innerHeight * 0.32;
    var current = sections[0].id;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= marker) current = section.id;
    });
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = sections[sections.length - 1].id;
    setActive(current);
  }
  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateActive);
    }
  }
  if (sections.length) {
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    updateActive();
  }

  /* Copy email button */
  var copyBtn = document.querySelector('[data-copy-email]');
  if (copyBtn && navigator.clipboard) {
    var copyLabel = copyBtn.querySelector('[data-copy-label]');
    var originalLabel = copyLabel ? copyLabel.textContent : '';
    var resetTimer = null;

    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-copy-email');
      var done = function () {
        copyBtn.classList.add('copied');
        if (copyLabel) copyLabel.textContent = 'Copied';
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          copyBtn.classList.remove('copied');
          if (copyLabel) copyLabel.textContent = originalLabel;
        }, 1800);
      };
      var fail = function () {
        if (copyLabel) copyLabel.textContent = 'Select';
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(function () {
          if (copyLabel) copyLabel.textContent = originalLabel;
        }, 1800);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(done, fail);
      } else {
        try {
          var ta = document.createElement('textarea');
          ta.value = email;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-1000px';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          var ok = document.execCommand('copy');
          document.body.removeChild(ta);
          if (ok) done(); else fail();
        } catch (err) {
          fail();
        }
      }
    });
  }
})();
