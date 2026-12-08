import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { HERO_DATA } from '../data/editorialData';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready, onNavigate }) {
  const heroRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax vertical travel on hero background without edge exposure
      gsap.fromTo(
        imgRef.current,
        { yPercent: -5 },
        {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo(
        imgRef.current,
        { scale: 1.14 },
        { scale: 1.02, duration: 1.6 }
      )
        .fromTo(
          '.hero .hero-reveal',
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.1 },
          '-=1.25'
        )
        .fromTo(
          '.hero .hero-fade',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 },
          '-=0.85'
        );
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="hero" ref={heroRef} className="hero">
      <div className="hero__media">
        <img
          ref={imgRef}
          src={HERO_DATA.image}
          alt={HERO_DATA.imageAlt}
          className="hero__img"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="container">
        <div className="hero__content">
          <div className="hero__headline-col">
            <span className="eyebrow eyebrow--light hero-fade">
              <span className="eyebrow-rule" />
              <span>{HERO_DATA.eyebrow}</span>
            </span>

            <h1 className="hero__title">
              {HERO_DATA.titleLines.map((line, i) => (
                <span key={line} className="reveal-line-wrap">
                  <span className="reveal-line hero-reveal">
                    {i === 1 ? <em>{line}</em> : line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          <div className="hero__aside">
            <p className="hero__lead hero-fade">{HERO_DATA.lead}</p>
            <div className="hero__actions hero-fade">
              <a
                href="#portfolio"
                className="btn-editorial btn-editorial--light"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#portfolio');
                }}
              >
                <span className="btn-editorial__label">{HERO_DATA.ctaLabel}</span>
                <span className="btn-editorial__icon">
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </span>
              </a>

              <a
                href="#contato"
                className="link-architectural"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#contato');
                }}
              >
                {HERO_DATA.secondaryLabel}
              </a>
            </div>
          </div>
        </div>

        <div className="hero__meta-strip hero-fade">
          <span>{HERO_DATA.coordinates}</span>
          <span className="hero__pillars">Imóveis &nbsp;|&nbsp; Investimento &nbsp;|&nbsp; Global</span>
          <div className="hero__scroll-hint">
            <span>Role para descobrir</span>
            <span className="hero__scroll-line" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
