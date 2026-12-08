import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null);
  const fillRef = useRef(null);
  const brandRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });

      tl.fromTo(
        brandRef.current,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' }
      )
        .to(
          fillRef.current,
          { scaleX: 1, duration: 0.95, ease: 'power2.inOut' },
          '-=0.35'
        )
        .to(
          counter,
          {
            val: 100,
            duration: 0.95,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (countRef.current) {
                countRef.current.textContent = String(Math.round(counter.val)).padStart(3, '0');
              }
            },
          },
          '<'
        )
        .to(rootRef.current, {
          yPercent: -100,
          duration: 0.9,
          ease: 'expo.inOut',
          delay: 0.12,
        })
        .set(rootRef.current, { display: 'none' });
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div className="preloader__top">
        <span>GCM Imobiliária · {`Imóveis | Investimento | Global`}</span>
        <span ref={countRef}>000</span>
      </div>

      <div className="preloader__center">
        <div className="reveal-line-wrap">
          <span ref={brandRef} className="preloader__brand reveal-line">
            GCM — <em>Imóveis, Investimento &amp; Global</em>
          </span>
        </div>
        <div className="preloader__progress-bar">
          <div ref={fillRef} className="preloader__progress-fill" />
        </div>
      </div>

      <div className="preloader__top">
        <span>Sede em Lisboa · Portugal &amp; Europa</span>
        <span>Acervo 2026</span>
      </div>
    </div>
  );
}
