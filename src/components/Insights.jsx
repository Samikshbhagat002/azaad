import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { useCycle, useInView, Rv } from '../hooks.jsx';
import Rail from './Rail.jsx';
import { ANIMATION_MS } from '../config.js';

/* Dashboard section. The charts draw in, then replay every ANIMATION_MS. */
export default function Insights() {
  const { t } = useLang();
  const ref = useRef(null);
  const visible = useInView(ref, { threshold: 0.25 });
  const tick = useCycle(ANIMATION_MS);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setOn(false);
    const id = setTimeout(() => setOn(true), 150);
    return () => clearTimeout(id);
  }, [visible, tick]);

  return (
    <section ref={ref} className={'ins' + (on ? ' in' : '')} id="insights">
      <div className="wrap center">
        <Rv as="span" className="tag">{t('Dashboards')}</Rv>
        <Rv as="h2" className="h2">{t('Your business, in one view')}</Rv>
        <Rv as="p" className="lead">{t('Sales, stock, customers and profit together on one screen. Sample numbers.')}</Rv>
      <Rv className="dsh">
            <div className="dp dp1"><div className="dh"><h3>{t("Revenue overview")}</h3><span className="bdg">{t("Sample data")}</span></div>
              <svg className="rl" viewBox="0 0 400 140" preserveAspectRatio="none" style={{width: "100%", height: "150px", marginTop: "8px"}}><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1338C8" stopOpacity=".35" /><stop offset="1" stopColor="#1338C8" stopOpacity="0" /></linearGradient></defs><path d="M0 110 C40 100 60 70 100 80 S160 40 200 55 S270 90 310 45 S370 20 400 15 V140 H0Z" fill="url(#ga)" /><path className="ln" pathLength="1" d="M0 110 C40 100 60 70 100 80 S160 40 200 55 S270 90 310 45 S370 20 400 15" /></svg>
              <div className="dk"><div>{t("Sales")}<b>₹4.8L</b></div><div>{t("Orders")}<b>312</b></div><div>{t("Expenses")}<b>₹1.2L</b></div></div></div>
            <div className="dp dp2"><h3>{t("Inventory status")}</h3><small>{t("Fast movers")}</small><div className="hb" style={{"--w": "82%"}}><i></i></div><small>{t("Regular")}</small><div className="hb" style={{"--w": "56%"}}><i></i></div><small>{t("Low stock")}</small><div className="hb" style={{"--w": "24%"}}><i></i></div>
              <div className="hrow"><span>{t("Customers")}</span><b>1,240</b></div><div className="hrow"><span>{t("Recent: Inv #1042")}</span><b style={{color: "var(--grn)"}}>{t("Paid")}</b></div></div>
            <div className="dp dp3"><div className="lv"><div className="live"><span className="pulse"></span>{t("Live view")}</div><span className="bdg">{t("Sample data")}</span></div>
              <div className="ring-w"><div><div className="ring" style={{"--t": "72", "--c": "#1338C8"}}><b>72%</b></div>{t("Orders fulfilled")}</div><div><div className="ring" style={{"--t": "58", "--c": "#6D4BD8"}}><b>58%</b></div>{t("Stock health")}</div><div><div className="ring" style={{"--t": "86", "--c": "#15803D"}}><b>86%</b></div>{t("Collections")}</div></div></div>
            <div className="dp dp4"><h3>{t("Live insights")}</h3><small>{t("Charts update as you work")}</small>
              <Rail className="chg">
            <div className="cbox">
              <h3>{t("Weekly sales")}</h3><small>{t("₹ in thousands")}</small>
              <div className="bars">
                <div><span style={{"--h": "45%", "--d": "0s"}}></span>{t("Mon")}</div><div><span style={{"--h": "62%", "--d": ".1s"}}></span>{t("Tue")}</div><div><span style={{"--h": "50%", "--d": ".2s"}}></span>{t("Wed")}</div><div><span style={{"--h": "78%", "--d": ".3s"}}></span>{t("Thu")}</div><div><span style={{"--h": "66%", "--d": ".4s"}}></span>{t("Fri")}</div><div><span style={{"--h": "92%", "--d": ".5s"}}></span>{t("Sat")}</div><div><span style={{"--h": "72%", "--d": ".6s"}}></span>{t("Sun")}</div>
              </div>
            </div>
            <div className="cbox" style={{"--d": ".15s"}}>
              <h3>{t("Sales by channel")}</h3><small>{t("This month")}</small>
              <svg className="donut" viewBox="0 0 100 100" aria-hidden="true">
                <circle className="t" cx="50" cy="50" r="40" pathLength="100" />
                <circle className="s s1" cx="50" cy="50" r="40" pathLength="100" stroke="#F5BE12" />
                <circle className="s s2" cx="50" cy="50" r="40" pathLength="100" stroke="#15803D" style={{strokeDashoffset: "-45"}} />
                <circle className="s s3" cx="50" cy="50" r="40" pathLength="100" stroke="#FF9933" style={{strokeDashoffset: "-80"}} />
              </svg>
              <div className="lgd"><span><i style={{background: "#FFD23F"}}></i>{t("Retail 45%")}</span><span><i style={{background: "#15803D"}}></i>{t("Wholesale 35%")}</span><span><i style={{background: "#FF9933"}}></i>{t("Online 20%")}</span></div>
            </div>
            <div className="cbox" style={{"--d": ".3s"}}>
              <h3>{t("Profit trend")}</h3><small>{t("Last 6 months")}</small>
              <svg className="line" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1338C8" stopOpacity=".35" /><stop offset="1" stopColor="#1338C8" stopOpacity="0" /></linearGradient></defs>
                <path className="ar" d="M0 150 C40 130 70 150 100 110 S160 70 200 80 S260 30 300 20 L300 200 L0 200Z" />
                <path className="ln" pathLength="1" d="M0 150 C40 130 70 150 100 110 S160 70 200 80 S260 30 300 20" />
              </svg>
              <div className="kpis"><div>{t("Profit")}<b>+18%</b></div><div>{t("Best month")}<b>{t("Sep")}</b></div></div>
            </div>
            </Rail>
          </div>
        </Rv>
      </div>
    </section>
  );
}
