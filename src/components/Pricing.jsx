import { Rv } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import Rail from './Rail.jsx';

export default function Pricing() {
  const { t, k } = useLang();
  return (
    <section className="prc" id="pricing">
      <div className="wrap center">
        <Rv as="span" className="tag">{k('prc_tag', 'Pricing')}</Rv>
        <Rv as="h2" className="h2">{k('prc_h', 'Simple plans, no hidden charges')}</Rv>
        <Rv as="p" className="lead">{k('prc_p', 'Sample prices for this demo.')}</Rv>
        <Rail className="pg">
          <Rv className="plan">
            <h3>{t('Starter')}</h3>
            <div className="price">₹499<small>{t('/month')}</small></div>
            <ul><li>{t('1 user, 1 branch')}</li><li>{t('GST billing')}</li><li>{t('Email support')}</li></ul>
            <a href="#contact" className="btn btn-o btn-blk">{t('Request a demo')}</a>
          </Rv>
          <Rv className="plan hot" delay={0.1}>
            <span className="rib">{k('popular', 'Most popular')}</span>
            <h3>{t('Growth')}</h3>
            <div className="price">₹999<small>{t('/month')}</small></div>
            <ul><li>{t('5 users, 3 branches')}</li><li>{t('Stock and accounts')}</li><li>{t('Phone and WhatsApp support')}</li></ul>
            <a href="#contact" className="btn btn-y btn-blk">{t('Request a demo')}</a>
          </Rv>
          <Rv className="plan" delay={0.2}>
            <h3>{t('Enterprise')}</h3>
            <div className="price">{t('Custom')}</div>
            <ul><li>{t('Unlimited users')}</li><li>{t('Factory and distribution')}</li><li>{t('Dedicated manager')}</li></ul>
            <a href="#contact" className="btn btn-o btn-blk">{t('Talk to us')}</a>
          </Rv>
        </Rail>
      </div>
    </section>
  );
}
