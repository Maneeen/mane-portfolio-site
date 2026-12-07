import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { usePrefs } from '../context/Prefs';
import { aiWorks, aiTools, promoWorks } from '../data/aiWorks';
import { useIsTablet } from '../hooks/useMediaQuery';

// Cards play a light copy from /ai/preview/; the full file is for the players
const preview = (src) => src.replace('/ai/', '/ai/preview/');

// Loads the card video only when it comes near the screen and plays it
// only while it is on screen
function useCardVideo(ref, hasVideo) {
  const [near, setNear] = useState(false);
  const seen = useRef(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || !hasVideo) return;
    const load = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          load.disconnect();
        }
      },
      { rootMargin: '0px 400px 300px 400px' }
    );
    const play = new IntersectionObserver(
      ([e]) => {
        seen.current = e.isIntersecting;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 }
    );
    load.observe(v);
    play.observe(v);
    return () => {
      load.disconnect();
      play.disconnect();
    };
  }, [ref, hasVideo]);
  // the source arrives after the card is already on screen
  useEffect(() => {
    if (near && seen.current) ref.current?.play().catch(() => {});
  }, [ref, near]);
  return near;
}

// One 9:16 card: a muted looping video (the pill turns the sound on, a click
// opens it in the lightbox) or a grey placeholder
function Reel({ item, index, lang, w, hidden, onOpen }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  const c = item[lang] ?? item.en;

  const near = useCardVideo(ref, !!item.video);
  // the lightbox takes over the sound
  useEffect(() => {
    const hush = () => setMuted(true);
    window.addEventListener('ai-lightbox-open', hush);
    return () => window.removeEventListener('ai-lightbox-open', hush);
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
        src={near ? preview(item.video) : undefined}
        poster={item.poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        onClick={() => onOpen(index)}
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
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  const [promo, setPromo] = useState(null);
  const closePromo = useCallback(() => setPromo(null), []);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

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
      if (!hover && !drag && openRef.current === null) offset += speed * dt;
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
              onOpen={setOpen}
            />
          ))}
        </div>
      </div>

      <div className="promo">
        <h3 className="promo__title">{w.promoTitle}</h3>
        <div className="promo__row">
          {promoWorks.map((item, i) => (
            <PromoCard key={item.id} item={item} index={i} lang={lang} w={w} onOpen={setPromo} />
          ))}
        </div>
      </div>

      {promo !== null && (
        <Lightbox start={promo} lang={lang} w={w} onClose={closePromo} list={promoWorks} wide />
      )}

      {open !== null &&
        (isTablet ? (
          <MobileReels start={open} lang={lang} w={w} onClose={close} />
        ) : (
          <Lightbox start={open} lang={lang} w={w} onClose={close} />
        ))}
    </section>
  );
}

// Full-screen player: arrows / keys / swipe go through the videos,
// sound only from its button
function Lightbox({ start, lang, w, onClose, list = aiWorks, wide = false }) {
  const items = list.filter((x) => x.video);
  const [i, setI] = useState(() => Math.max(0, items.indexOf(list[start])));
  const [muted, setMuted] = useState(true);
  const swipe = useRef(null);
  const n = items.length;
  const go = useCallback((d) => setI((x) => (x + d + n) % n), [n]);

  const onKey = useCallback(
    (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    },
    [go]
  );
  usePlayerChrome(onClose, onKey);

  const item = items[i];
  const c = item[lang] ?? item.en;

  return createPortal(
    <div
      className={`lightbox${wide ? ' lightbox--wide' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onPointerDown={(e) => (swipe.current = e.clientX)}
      onPointerUp={(e) => {
        const dx = e.clientX - (swipe.current ?? e.clientX);
        swipe.current = null;
        if (e.pointerType !== 'mouse' && Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <button type="button" className="lightbox__btn lightbox__close" onClick={onClose} aria-label={w.close}>
        <X size={20} />
      </button>
      {n > 1 && (
        <button type="button" className="lightbox__btn lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label={w.prev}>
          <ChevronLeft size={24} />
        </button>
      )}

      <figure className="lightbox__stage">
        <div className="lightbox__frame">
          <video
            key={item.id}
            className="lightbox__video"
            src={item.video}
            poster={item.poster}
            autoPlay
            loop
            playsInline
            muted={muted}
          />
          <button type="button" className="reel__sound" onClick={() => setMuted((m) => !m)}>
            {muted ? w.soundOff : w.soundOn}
          </button>
        </div>
        <figcaption className="lightbox__cap">
          <span>
            {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
          <strong>{c.title}</strong>
          <span>{c.note}</span>
          <Tags tags={item.tags} />
        </figcaption>
      </figure>

      {n > 1 && (
        <button type="button" className="lightbox__btn lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label={w.next}>
          <ChevronRight size={24} />
        </button>
      )}
    </div>,
    document.body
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
            {tool.icon && <img src={tool.icon} alt="" className={tool.mono ? 'is-mono' : undefined} />}
            {tool.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Horizontal promo card: muted loop on screen, click opens the player
function PromoCard({ item, index, lang, w, onOpen }) {
  const ref = useRef(null);
  const c = item[lang] ?? item.en;
  const num = String(index + 1).padStart(2, '0');

  const near = useCardVideo(ref, !!item.video);

  if (!item.video) {
    return (
      <article className="promo-card promo-card--empty">
        <span className="reel__num">{num}</span>
        <span className="reel__soon">{w.soon}</span>
      </article>
    );
  }

  return (
    <article className="promo-card">
      <video
        ref={ref}
        className="promo-card__video"
        src={near ? preview(item.video) : undefined}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="none"
        onClick={() => onOpen(index)}
      />
      <div className="reel__cap">
        <span className="reel__num">{num}</span>
        <strong>{c.title}</strong>
        <span>{c.note}</span>
      </div>
    </article>
  );
}

const Tags = ({ tags }) =>
  tags?.length ? (
    <ul className="ai-tags">
      {tags.map((tag) => (
        <li key={tag}>#{tag}</li>
      ))}
    </ul>
  ) : null;

// Shared by both players: body scroll lock, Esc to close, hush the carousel
function usePlayerChrome(onClose, onKey) {
  useEffect(() => {
    window.dispatchEvent(new Event('ai-lightbox-open'));
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      else onKey?.(e);
    };
    window.addEventListener('keydown', key);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener('keydown', key);
    };
  }, [onClose, onKey]);
}

// Phones and tablets: full-screen videos you scroll vertically, like Reels.
// Only the video on screen plays; sound only from its button.
function MobileReels({ start, lang, w, onClose }) {
  const items = aiWorks.filter((x) => x.video);
  const first = Math.max(0, items.indexOf(aiWorks[start]));
  const [muted, setMuted] = useState(true);
  const feedRef = useRef(null);
  usePlayerChrome(onClose);

  // the list is rendered three times; we start in the middle copy and,
  // whenever scrolling settles in an outer copy, jump back to the same
  // video in the middle one, so the feed never ends
  const n = items.length;
  const feedItems = [...items, ...items, ...items];

  useEffect(() => {
    const feed = feedRef.current;
    const h = () => feed.clientHeight;
    feed.scrollTop = (n + first) * h();

    const videos = [...feed.querySelectorAll('video')];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target;
          if (e.intersectionRatio > 0.6) v.play().catch(() => {});
          else {
            v.pause();
            v.currentTime = 0;
          }
        }),
      { root: feed, threshold: [0, 0.6, 1] }
    );
    videos.forEach((v) => io.observe(v));

    let timer;
    const recenter = () => {
      const idx = Math.round(feed.scrollTop / h());
      if (idx < n || idx >= 2 * n) {
        const target = (idx % n) + n;
        // keep the sound/position feel: hand over the current time
        const from = videos[idx];
        const to = videos[target];
        if (from && to) to.currentTime = from.currentTime;
        feed.style.scrollSnapType = 'none';
        feed.scrollTop = target * h();
        feed.style.scrollSnapType = '';
      }
    };
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(recenter, 140);
    };
    feed.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      clearTimeout(timer);
      feed.removeEventListener('scroll', onScroll);
    };
  }, [first, n]);

  return createPortal(
    <div className="mreels" role="dialog" aria-modal="true" aria-label={w.title}>
      <div className="mreels__feed" ref={feedRef}>
        {feedItems.map((item, k) => {
          const c = item[lang] ?? item.en;
          const i = k % n;
          return (
            <section key={`${item.id}-${k}`} className="mreel" aria-hidden={k < n || k >= 2 * n || undefined}>
              <video
                className="mreel__video"
                src={item.video}
                poster={item.poster}
                loop
                playsInline
                muted={muted}
                preload={Math.abs(k - n - first) <= 1 ? 'auto' : 'none'}
              />
              <div className="mreel__cap">
                <span>
                  {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
                </span>
                <strong>{c.title}</strong>
                <span>{c.note}</span>
                <Tags tags={item.tags} />
              </div>
            </section>
          );
        })}
      </div>
      <button type="button" className="lightbox__btn mreels__close" onClick={onClose} aria-label={w.close}>
        <X size={20} />
      </button>
      <button type="button" className="reel__sound mreels__sound" onClick={() => setMuted((m) => !m)}>
        {muted ? w.soundOff : w.soundOn}
      </button>
    </div>,
    document.body
  );
}
