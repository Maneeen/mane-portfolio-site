import { useEffect, useRef, useState } from 'react';
import { usePrefs } from '../context/Prefs';
import { aiWorks, aiTools } from '../data/aiWorks';
import { useIsTablet } from '../hooks/useMediaQuery';

// One 9:16 card: a muted looping video (tap for sound) or a grey placeholder
function Reel({ item, index, lang, w, hidden }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  const c = item[lang] ?? item.en;

  // play only while the card is on screen
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.4 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const num = String(index + 1).padStart(2, '0');

  if (!item.video) {
    return (
      <article className="reel reel--empty" aria-hidden={hidden || undefined}>
        <span className="reel__num">{num}</span>
        <span className="reel__soon">{w.soon}</span>
      </article>
    );
  }

  return (
    <article className="reel" aria-hidden={hidden || undefined}>
      <video
        ref={ref}
        className="reel__video"
        src={item.video}
        poster={item.poster}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        onClick={() => setMuted((m) => !m)}
      />
      <button type="button" className="reel__sound" onClick={() => setMuted((m) => !m)}>
        {muted ? w.soundOff : w.soundOn}
      </button>
      <div className="reel__cap">
        <span className="reel__num">{num}</span>
        <strong>{c.title}</strong>
        <span>{c.note}</span>
      </div>
    </article>
  );
}

// Works block of the AI creator page: an endless row of reels that slowly
// drifts on its own (the list is rendered twice so the loop has no seam).
// Hovering pauses it; horizontal scroll and drag move it.
export default function AiWorks() {
  const { t, lang } = usePrefs();
  const w = t.roleWorks;
  const isTablet = useIsTablet();
  const loop = [...aiWorks, ...aiWorks];
  const pinRef = useRef(null);
  const trackRef = useRef(null);

  // The row drifts on its own; horizontal wheel / trackpad and drag move it
  // too. Offset wraps at half the track, where the second copy starts.
  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const speed = reduce ? 0 : 32; // px per second
    let offset = 0;
    let hover = false;
    let drag = null;
    let last = performance.now();
    let raf;

    const wrap = () => {
      const half = track.scrollWidth / 2;
      if (!half) return;
      offset = ((offset % half) + half) % half;
    };

    const tick = (now) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (!hover && !drag) offset += speed * dt;
      wrap();
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onWheel = (e) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return; // vertical scroll keeps scrolling the page
      e.preventDefault();
      offset += dx;
    };
    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, start: offset, moved: false };
    };
    const onMove = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) {
        drag.moved = true;
        pin.setPointerCapture?.(e.pointerId);
      }
      if (drag.moved) offset = drag.start - dx;
    };
    const onUp = () => {
      if (drag?.moved) {
        // swallow the click that ends a drag so it doesn't toggle sound
        const stop = (ev) => ev.stopPropagation();
        pin.addEventListener('click', stop, { capture: true, once: true });
        setTimeout(() => pin.removeEventListener('click', stop, { capture: true }), 0);
      }
      drag = null;
    };
    const onEnter = (e) => e.pointerType === 'mouse' && (hover = true);
    const onLeave = () => (hover = false);

    pin.addEventListener('wheel', onWheel, { passive: false });
    pin.addEventListener('pointerdown', onDown);
    pin.addEventListener('pointermove', onMove);
    pin.addEventListener('pointerup', onUp);
    pin.addEventListener('pointercancel', onUp);
    pin.addEventListener('pointerenter', onEnter);
    pin.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      pin.removeEventListener('wheel', onWheel);
      pin.removeEventListener('pointerdown', onDown);
      pin.removeEventListener('pointermove', onMove);
      pin.removeEventListener('pointerup', onUp);
      pin.removeEventListener('pointercancel', onUp);
      pin.removeEventListener('pointerenter', onEnter);
      pin.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section id="works" className="section with-panel ai-works">
      <div className="label">{w.label}</div>
      <h2 className="ai-works__title">{w.title}</h2>
      <p className="ai-works__note">{isTablet ? w.noteTouch : w.note}</p>

      <div className="ai-works__pin" ref={pinRef}>
        <div className="ai-works__track" ref={trackRef}>
          {loop.map((item, i) => (
            <Reel
              key={`${item.id}-${i}`}
              item={item}
              index={i % aiWorks.length}
              lang={lang}
              w={w}
              hidden={i >= aiWorks.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Tool chips with icons, shown on the AI creator page right under Skills
export function AiTools() {
  const { t } = usePrefs();
  return (
    <div className="ai-tools">
      <div className="ai-tools__label">{t.roleWorks.toolsLabel}</div>
      <ul className="ai-tools__list">
        {aiTools.map((tool) => (
          <li key={tool.name} className="ai-tool">
            {tool.icon && <img src={tool.icon} alt="" />}
            {tool.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
