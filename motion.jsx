/* global React */
// Motion layer: scroll reveals, image wipes, parallax and the header's
// scrolled state. One rAF loop + scroll events. No external libraries.

function MotionLayer({ enabled = true }) {
  React.useEffect(() => {
    const reduce = !enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = null;

    const update = () => {
      const st = window.scrollY || -(document.body.getBoundingClientRect().top) || 0;
      document.body.classList.toggle('scrolled', st > 12);

      document.querySelectorAll('.reveal:not(.in), .r-mask:not(.in), .img-reveal:not(.in)').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (reduce || (r.top < innerHeight * 0.9 && r.bottom > 0)) el.classList.add('in');
      });

      document.querySelectorAll('[data-parallax]').forEach((el) => {
        if (reduce) { el.style.transform = ''; return; }
        const sp = parseFloat(el.getAttribute('data-parallax')) || 0;
        const r = el.parentElement.getBoundingClientRect();
        const off = (r.top + r.height / 2) - innerHeight / 2;
        el.style.transform = `translate3d(0, ${(-off * sp).toFixed(1)}px, 0) scale(1.18)`;
      });
    };

    const loop = () => { update(); raf = requestAnimationFrame(loop); };
    loop();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [enabled]);

  return null;
}

Object.assign(window, { MotionLayer });
