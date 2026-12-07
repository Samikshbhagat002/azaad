import { useEffect, useRef, useState } from 'react';
import { ANIMATION_MS } from '../config.js';
import { FEATURES } from '../data.js';
import { Rv, useMediaQuery } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import Icon from './Icon.jsx';

const N = FEATURES.length;
const TICKER = FEATURES.map((f) => f.title);

/* 3D carousel: moves to the next card every ANIMATION_MS. Hover pauses it. */
export default function Features() {
  const { t, k } = useLang();
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [epoch, setEpoch] = useState(0);          // bumps when the timer restarts (resume after hover)
  const [flipped, setFlipped] = useState({});
  const stage = useRef(null);
  const narrow = useMediaQuery('(max-width:640px)');

  const go = (n) => setCur(((n % N) + N) % N);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setCur((c) => (c + 1) % N), ANIMATION_MS);
    return () => clearInterval(id);
  }, [cur, paused, epoch]);

  useEffect(() => {
    const onKey = (e) => {
      const r = stage.current && stage.current.getBoundingClientRect();
      if (!r || r.bottom < 0 || r.top > innerHeight) return;
      if (e.key === 'ArrowRight') setCur((c) => (c + 1) % N);
      if (e.key === 'ArrowLeft') setCur((c) => (c - 1 + N) % N);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const press = (i) => {
    if (i !== cur) { go(i); return; }
    setFlipped((f) => ({ ...f, [i]: !f[i] }));
  };

  const tickerItems = [...TICKER, ...TICKER];

  return (
    <section className={'kf' + (paused ? ' kf-paused' : '')} id="features">
      <div className="wrap center">
        <Rv as="span" className="tag">{k('feat_tag', 'Key features')}</Rv>
        <Rv as="h2" className="h2">{t('Everything your business needs')}</Rv>
        <Rv as="p" className="lead">{t('Cards move on their own. Hover to pause, and click a card to see its details.')}</Rv>
        <div className="kf-ticker" aria-hidden="true">
          <div className="kf-track">{tickerItems.map((x, i) => <span key={i}>{t(x)}</span>)}</div>
        </div>

        <div
          className="stage3"
          id="stage3"
          ref={stage}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => { setPaused(false); setEpoch((e) => e + 1); }}
        >
          <span className="kf-orb o1" aria-hidden="true" /><span className="kf-orb o2" aria-hidden="true" />
          <span className="kf-dot d1" aria-hidden="true" /><span className="kf-dot d2" aria-hidden="true" />
          <span className="kf-dot d3" aria-hidden="true" /><span className="kf-dot d4" aria-hidden="true" />
          {FEATURES.map((f, i) => {
            let d = (((i - cur) % N) + N) % N;
            if (d > N / 2) d -= N;
            const ad = Math.abs(d);
            const hide = ad > 1;
            const x = d * (narrow ? 46 : 60);
            const style = {
              transform: `translate(-50%,-50%) translateX(${x}%) translateZ(${-ad * 120}px) rotateY(${d * -14}deg) scale(${1 - ad * 0.14})`,
              opacity: hide ? 0 : ad ? 0.72 : 1,
              zIndex: 10 - ad,
              pointerEvents: hide ? 'none' : 'auto',
            };
            const cls = 'cc ' + (i % 2 ? 'b' : 'g') + (d === 0 ? ' mid' : '') + (flipped[i] ? ' flip' : '');
            return (
              <div
                key={f.title}
                className={cls}
                style={style}
                tabIndex={0}
                role="button"
                aria-label={`${f.title}: see details`}
                onClick={() => press(i)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(i); } }}
              >
                <div className="cin">
                  <div className="face front">
                    <b className="ghost" aria-hidden="true">{String(i + 1).padStart(2, '0')}</b>
                    <div className="ib"><Icon d={f.icon} /></div>
                    <h3>{t(f.title)}</h3>
                    <p>{t(f.p)}</p>
                    <span className="see">{t('See details →')}</span>
                  </div>
                  <div className="face back">
                    <div className="ib"><Icon d={f.icon} /></div>
                    <h3>{t(f.title)}</h3>
                    <ul>{f.bullets.map((b) => <li key={b}>{t(b)}</li>)}</ul>
                    <span className="see back-l" style={{ marginTop: 'auto' }}>{t('← Back')}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="cbar">
          <button className="cbtn" aria-label="Previous feature" onClick={() => go(cur - 1)}>←</button>
          <div className="cdots">
            {FEATURES.map((f, i) => <i key={f.title} className={i === cur ? 'on' : ''} onClick={() => go(i)} />)}
          </div>
          <button className="cbtn" aria-label="Next feature" onClick={() => go(cur + 1)}>→</button>
        </div>
        <div className="kf-prog" aria-hidden="true"><i key={cur + '-' + epoch} className="run" /></div>
        <p className="hint">{t('Click the center card to flip it.')}</p>
      </div>
    </section>
  );
}
