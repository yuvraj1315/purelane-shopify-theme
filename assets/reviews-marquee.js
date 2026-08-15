/**
 * <reviews-marquee> — the entire behavior layer for the Reviews Rail:
 * a pause/play toggle button (WCAG 2.2.2 requires a way to stop
 * auto-moving content that doesn't depend on hover) and pausing while a
 * touch is in progress, since touch devices have no :hover to rely on.
 *
 * Deliberately not doing anything else here — hover/keyboard-focus pause
 * and the reduced-motion fallback are both pure CSS (purelane-reviews.css)
 * and don't need JS at all. Scroll position, the marquee animation
 * itself, and the seamless loop are all CSS too; this file only ever
 * toggles one class.
 */
class ReviewsMarquee extends HTMLElement {
  connectedCallback() {
    this.toggle = this.querySelector('[data-marquee-toggle]');
    this.viewport = this.querySelector('.pl-reviewrail__viewport');

    if (this.toggle) {
      this.toggle.addEventListener('click', this.onToggle.bind(this));
    }

    if (this.viewport) {
      this.viewport.addEventListener('touchstart', this.onTouchStart.bind(this), { passive: true });
      this.viewport.addEventListener('touchend', this.onTouchEnd.bind(this), { passive: true });
    }
  }

  onToggle() {
    const paused = this.classList.toggle('is-paused');
    this.toggle.setAttribute('aria-pressed', String(paused));
  }

  onTouchStart() {
    this._touchResumeNeeded = !this.classList.contains('is-paused');
    this.classList.add('is-paused');
  }

  onTouchEnd() {
    if (this._touchResumeNeeded) {
      this.classList.remove('is-paused');
      this._touchResumeNeeded = false;
    }
  }
}

/* Registering the same tag name twice throws — a second Reviews Rail
   instance on the same page emits this same <script src> tag again, so
   guard against that rather than relying on it never happening. */
if (!customElements.get('reviews-marquee')) {
  customElements.define('reviews-marquee', ReviewsMarquee);
}
