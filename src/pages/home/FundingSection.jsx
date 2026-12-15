import { Fragment, useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IconArrowRight } from '../../components/common/SocialIcons';
import { AMOUNT_MAX_USD, AMOUNT_MIN_USD } from '../../config/grantForm';
import { COPY } from '../../config/i18n';
import { useLanguage } from '../../context/useLanguage';
import '../../styles/components/glass-button.css';
import '../../styles/sections/funding.css';

// Count-up length in ms. Default: 1600. Longer → slower, more deliberate roll; shorter → snappier.
const COUNT_MS = 1600;
// Share of the figure that must be on screen before it rolls. Default: 0.9 (practically all of it).
const COUNT_VISIBLE = 0.9;
const formatUsd = (n) => n.toLocaleString('en-US');

/**
 * Grant range as two rolling figures. It watches its own box, not the section, and replays every time
 * it comes back on screen, so it rolls however the reader arrives (scroll, hero button, another page).
 * Digits are written straight to the DOM from one RAF loop (no per-frame React renders); each figure
 * reserves its final width so the card never jitters. No-JS / reduced-motion readers get the final numbers.
 */
function FundingAmount({ prefix, suffix }) {
  const rootRef = useRef(null);
  const minRef = useRef(null);
  const maxRef = useRef(null);
  const visible = useInView(rootRef, { amount: COUNT_VISIBLE });

  useEffect(() => {
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const targets = [[minRef.current, AMOUNT_MIN_USD], [maxRef.current, AMOUNT_MAX_USD]];
    let start = 0;
    const tick = (now) => {
      start ||= now;
      const t = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - t, 4);
      for (const [el, target] of targets) el.textContent = formatUsd(Math.round(target * eased));
      if (t < 1) animId = requestAnimationFrame(tick);
    };
    for (const [el] of targets) el.textContent = '0';
    let animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      for (const [el, target] of targets) el.textContent = formatUsd(target);
    };
  }, [visible]);

  const figure = (ref, value) => {
    const text = formatUsd(value);
    return (
      <>
        {prefix}
        <span ref={ref} className="funding-amount__num" style={{ minWidth: `${text.length}ch` }}>{text}</span>
      </>
    );
  };

  return (
    <span ref={rootRef}>
      {figure(minRef, AMOUNT_MIN_USD)}
      <span className="funding-amount__dash">–</span>
      {figure(maxRef, AMOUNT_MAX_USD)}
      {suffix && <span className="funding-amount__suffix">{suffix}</span>}
    </span>
  );
}

/**
 * FundingSection — grants screen, the second screen right after Hero.
 *
 * Transparent: UnifiedStage keeps the hero's droplets floating behind it (see updateScrollProgress),
 * with a soft dark vignette for legibility. Editorial layout: kicker, heading, three frosted key-facts
 * cards and the apply CTA. The detailed process lives on /apply.
 */
export default function FundingSection() {
  const { lang } = useLanguage();
  const copy = COPY.funding[lang];
  const revealRef = useRef(null);
  const inView = useInView(revealRef, { once: true, margin: '-80px' });
  const reveal = `funding-reveal ${inView ? 'is-revealed' : ''}`;

  return (
    <section id="funding" className="funding-section">
      <div className="funding-content" ref={revealRef}>
        <div className={`funding-kicker ${reveal}`}>
          <span>{copy.kicker}</span>
          <span className="funding-kicker__rule" />
        </div>

        <h2 className={`funding-heading ${reveal}`}>
          {copy.headingLines.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              <span className={i === copy.headingLines.length - 1 ? 'funding-heading__display' : 'funding-heading__light'}>
                {line}
              </span>
            </Fragment>
          ))}
        </h2>

        <p className={`funding-subline ${reveal}`}>{copy.subtitle}</p>

        <dl className={`funding-facts ${reveal}`}>
          {copy.facts.map((fact) => (
            <div key={fact.label} className="funding-fact">
              <dt className="funding-fact__label">{fact.label}</dt>
              <dd className="funding-fact__value">
                {fact.amount ? <FundingAmount {...fact.amount} /> : fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className={`funding-cta-row ${reveal}`}>
          <Link to="/apply" className="glass-btn glass-btn--light">
            {copy.cta}
            <IconArrowRight className="glass-btn__arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
