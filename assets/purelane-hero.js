/**
 * Purelane Hero — product stage carousel + ambient product motion.
 *
 * Initializes once per `.pl-hero` section found on the page and scopes
 * every lookup to that section's own subtree — no `id`/`getElementById`
 * anywhere, so two Hero sections on one page (e.g. the same section used
 * twice) never collide on a shared DOM id or accidentally drive each
 * other's carousel.
 *
 * Motion is gated by BOTH the OS-level prefers-reduced-motion query AND
 * this section's own "Enable stage animation" setting (read from
 * data-animate on the <section>) — either one being off disables autoplay,
 * drift, and parallax. The carousel itself (manual dot navigation) still
 * works with motion disabled; only the automatic parts are skipped.
 */
(function () {
  'use strict';

  var osReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isDesktop = window.matchMedia('(min-width: 1024px)').matches;

  function initHero(section) {
    if (section.dataset.plHeroInit) return;
    section.dataset.plHeroInit = 'true';

    var animateSetting = section.getAttribute('data-animate') !== 'false';
    var reduce = osReduce || !animateSetting;

    /* ---------- product stage: 1 -> 2 -> 3 products ---------- */
    var hstage = section.querySelector('.pl-hstage');
    if (hstage) {
      var slides = [].slice.call(hstage.querySelectorAll('.pl-hslide'));
      var dots = [].slice.call(section.querySelectorAll('.pl-hdots button'));
      var current = 0;
      var timer = null;

      var goTo = function (n) {
        current = (n + slides.length) % slides.length;
        slides.forEach(function (slide, i) {
          var active = i === current;
          slide.classList.toggle('on', active);
          if (active) {
            slide.removeAttribute('aria-hidden');
          } else {
            slide.setAttribute('aria-hidden', 'true');
          }
        });
        dots.forEach(function (dot, i) {
          var active = i === current;
          dot.classList.toggle('on', active);
          dot.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      };

      var play = function () {
        if (!timer && !reduce && slides.length > 1) {
          timer = setInterval(function () {
            goTo(current + 1);
          }, 3800);
        }
      };

      var stop = function () {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      };

      dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () {
          stop();
          goTo(i);
          play();
        });
      });

      hstage.addEventListener('mouseenter', stop);
      hstage.addEventListener('mouseleave', play);

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                play();
              } else {
                stop();
              }
            });
          },
          { threshold: 0.2 }
        ).observe(hstage);
      } else {
        play();
      }
    }

    /* ---------- ambient drop-shadow drift on the stage ---------- */
    var stageWrap = section.querySelector('.pl-hero__stage-wrap');
    if (!reduce && stageWrap && stageWrap.animate) {
      stageWrap.animate(
        [
          { filter: 'drop-shadow(0 34px 54px rgba(2,20,19,.25))' },
          { filter: 'drop-shadow(0 42px 68px rgba(2,20,19,.32))' },
          { filter: 'drop-shadow(0 34px 54px rgba(2,20,19,.25))' }
        ],
        { duration: 7000, iterations: Infinity, easing: 'ease-in-out' }
      );
    }

    /* ---------- pointer parallax on the stage (desktop only) ---------- */
    if (!reduce && stageWrap && isDesktop) {
      var raf = null;
      var mx = 0;
      var my = 0;

      var applyParallax = function () {
        raf = null;
        stageWrap.style.transform =
          'translate3d(' + (mx * -16).toFixed(2) + 'px,' + (my * -10).toFixed(2) + 'px,0)';
      };

      window.addEventListener(
        'mousemove',
        function (e) {
          mx = (e.clientX / window.innerWidth - 0.5) * 2;
          my = (e.clientY / window.innerHeight - 0.5) * 2;
          if (!raf) raf = requestAnimationFrame(applyParallax);
        },
        { passive: true }
      );
    }
  }

  document.querySelectorAll('.pl-hero').forEach(initHero);

  /* Re-init a Hero section the merchant adds or re-renders live in the
     theme editor — Shopify swaps that section's DOM on save, so a
     section added after this script's first pass would otherwise stay
     inert until a full page reload. initHero() is idempotent per
     section via the data-pl-hero-init guard above. */
  if (window.Shopify && window.Shopify.designMode) {
    document.addEventListener('shopify:section:load', function (event) {
      var section = event.target.querySelector('.pl-hero');
      if (section) initHero(section);
    });
  }
})();
