import { Children, useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '../hooks.jsx';

/* On phones a grid becomes a horizontal swipe rail with dots. Elsewhere it is just the grid. */
export default function Rail({ className = '', children, ...rest }) {
  const ref = useRef(null);
  const mobile = useMediaQuery('(max-width:640px)');
  const [w, setW] = useState(null);
  const [idx, setIdx] = useState(0);
  const n = Children.count(children);

  useEffect(() => {
    if (!mobile) return;
    const calc = () => {
      const el = ref.current;
      const avail = el && el.parentElement ? el.parentElement.clientWidth : innerWidth;
      setW(Math.max(200, Math.min(320, Math.round(avail * 0.8))));
    };
    calc();
    addEventListener('resize', calc);
    return () => removeEventListener('resize', calc);
  }, [mobile]);

  const onScroll = () => {
    const el = ref.current;
    if (!el || !el.children.length) return;
    const step = el.children[0].offsetWidth + 14;
    setIdx(step ? Math.round(el.scrollLeft / step) : 0);
  };

  return (
    <>
      <div
        {...rest}
        ref={ref}
        className={className + (mobile ? ' rail' : '')}
        style={mobile && w ? { '--rail-w': w + 'px' } : undefined}
        onScroll={mobile ? onScroll : undefined}
      >
        {children}
      </div>
      {mobile && n > 1 && (
        <div className="rdots" aria-hidden="true">
          {Array.from({ length: n }, (_, i) => <i key={i} className={i === idx ? 'on' : ''} />)}
        </div>
      )}
    </>
  );
}
