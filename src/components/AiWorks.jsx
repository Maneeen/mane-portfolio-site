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
// Hovering pauses it.
export default function AiWorks() {
  const { t, lang } = usePrefs();
  const w = t.roleWorks;
  const isTablet = useIsTablet();
  const loop = [...aiWorks, ...aiWorks];

  return (
    <section id="works" className="section with-panel ai-works">
      <div className="label">{w.label}</div>
      <h2 className="ai-works__title">{w.title}</h2>
      <p className="ai-works__note">{isTablet ? w.noteTouch : w.note}</p>

      <div className="ai-works__pin">
        <div className="ai-works__track" style={{ '--dur': `${aiWorks.length * 10}s` }}>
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
