import { Rv } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';

function Phone({ v }) {
  const T = [['Invoice #1042', 'Amount', '₹12,450', 'Status', 'Paid ✓'], ['Stock status', 'Items', '842', 'Low stock', '14']][v];
  const H = [26, 40, 32, 52, 44, 60];
  const { t } = useLang();
  const g = 'pg' + v;
  return (
    <svg viewBox="0 0 400 500" role="img" aria-label="A hand holding a phone running the AZAAD app">
      <defs>
        <linearGradient id={g} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#1338C8" /><stop offset="1" stopColor="#4C7DFF" /></linearGradient>
      </defs>
      <path d="M120 500l24-150 150 20 16 130z" fill="#B59AC6" />
      <path d="M146 480c-8-60 4-108 30-132l112 22c12 40 12 76 8 110z" fill="#E2AE8B" />
      <rect x="196" y="300" width="124" height="150" rx="56" fill="#D69F7A" />
      <g transform="rotate(-5 190 200)">
        <rect x="92" y="14" width="196" height="380" rx="32" fill="#17161B" />
        <rect x="101" y="23" width="178" height="362" rx="25" fill="#F7F9FF" />
        <rect x="160" y="30" width="60" height="12" rx="6" fill="#17161B" />
        <text x="116" y="66" fontSize="10" fontWeight="800" fill="#1338C8">AZAAD</text>
        <text x="116" y="86" fontSize="16" fontWeight="800" fill="#0B1E3A">{t(T[0])}</text>
        <rect x="116" y="98" width="76" height="52" rx="12" fill="#E8EDFF" />
        <rect x="196" y="98" width="76" height="52" rx="12" fill="#DDF2FB" />
        <text x="124" y="114" fontSize="8" fill="#6B7390">{t(T[1])}</text>
        <text x="124" y="136" fontSize="14" fontWeight="800" fill="#0B2796">{T[2]}</text>
        <text x="204" y="114" fontSize="8" fill="#6B7390">{t(T[3])}</text>
        <text x="204" y="136" fontSize="14" fontWeight="800" fill="#075985">{t(T[4])}</text>
        <rect x="116" y="158" width="154" height="116" rx="12" fill="#fff" stroke="#E3E8F6" />
        {H.map((h, i) => (
          <rect key={i} className="pbar" style={{ '--i': i }} x={122 + i * 24} y={262 - h} width="15" height={h} rx="4" fill={`url(#${g})`} />
        ))}
        <rect x="116" y="284" width="154" height="16" rx="8" fill="#EEF1FF" />
        <rect x="116" y="306" width="110" height="16" rx="8" fill="#F3EEFF" />
        <rect x="116" y="340" width="154" height="30" rx="15" fill="#1338C8" />
        <text x="193" y="360" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">{t('Create invoice ↗')}</text>
      </g>
      <rect x="250" y="150" width="76" height="30" rx="15" fill="#E7B896" />
      <rect x="254" y="186" width="76" height="30" rx="15" fill="#E2AE8B" />
      <rect x="252" y="222" width="74" height="30" rx="15" fill="#E7B896" />
      <rect x="246" y="258" width="66" height="28" rx="14" fill="#E2AE8B" />
      <rect x="70" y="262" width="92" height="34" rx="17" transform="rotate(38 90 278)" fill="#EBBE9E" />
    </svg>
  );
}

export default function Hand() {
  const { t } = useLang();
  return (
    <section className="hand" id="mobile">
      <div className="wrap two">
        <Rv>
          <span className="tag">{t('In your hand')}</span>
          <h2 className="h2">{t('Run the shop from your pocket')}</h2>
          <p className="lead">{t('AZAAD is being designed so owners and teams can follow sales, invoices and stock from a phone as easily as from a desk. Illustrative screens; features are in planning.')}</p>
          <div className="cta" style={{ marginTop: 28, display: 'flex' }}><a href="#contact" className="btn btn-y">{t('Request a Demo')}</a></div>
        </Rv>
        <Rv className="phones" delay={0.15}>
          <div className="ph1"><Phone v={0} /></div>
          <div className="ph2"><Phone v={1} /></div>
        </Rv>
      </div>
    </section>
  );
}
