import { useEffect, useRef, useState } from 'react';
import { ANIMATION_MS } from '../config.js';
import { Rv, useInView, useMediaQuery, useReducedMotion } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import Icon from './Icon.jsx';
import Rail from './Rail.jsx';

/* Portrait flip cards. One card flips by itself every ANIMATION_MS; hover (mouse) or tap (touch) flips on demand. */
export default function FlipGrid({ className, cards, scenes, delays, order = 0 }) {
  const { t, k } = useLang();
  const ref = useRef(null);
  const visible = useInView(ref, { threshold: 0.3 });
  const visRef = useRef(false);
  visRef.current = visible;
  const hold = useRef(0);
  const [flip, setFlip] = useState(-1);
  const canHover = useMediaQuery('(hover:hover)');
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => {
        if (!visRef.current || Date.now() < hold.current) return;
        setFlip((f) => (f + 1) % cards.length);
      }, ANIMATION_MS);
    }, 1200 * order);
    return () => { clearTimeout(start); clearInterval(id); };
  }, [reduce, order, cards.length]);

  return (
    <div ref={ref}>
      <Rail className={className + ' pgrid'}>
        {cards.map((c, i) => {
          const Scene = scenes[i];
          return (
            <Rv
              key={c.key}
              className={'pc' + (flip === i ? ' flip' : '')}
              delay={delays[i]}
              onMouseEnter={() => { if (canHover) { hold.current = Date.now() + 1e12; setFlip(i); } }}
              onMouseLeave={() => { if (canHover) { hold.current = Date.now() + 1800; setFlip(-1); } }}
              onClick={() => { if (!canHover) { setFlip((f) => (f === i ? -1 : i)); hold.current = Date.now() + 8000; } }}
            >
              <div className="pci">
                <div className="pf">
                  <span className="dpill">{t('↻ Flip for details')}</span>
                  <div className="sc" aria-hidden="true"><Scene /></div>
                  <h3>{k(c.key, c.title)}</h3>
                  <p>{k(c.pkey, c.p)}</p>
                </div>
                <div className="pf pb">
                  <div className="ib"><Icon d={c.icon} /></div>
                  <h3>{k(c.key, c.title)}</h3>
                  <ul>{c.bullets.map((b) => <li key={b}>{t(b)}</li>)}</ul>
                  <span className="dpill" style={{ position: 'static', alignSelf: 'flex-start' }}>{t('↻ Flip back')}</span>
                </div>
              </div>
            </Rv>
          );
        })}
      </Rail>
    </div>
  );
}
