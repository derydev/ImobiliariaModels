import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { ATELIER_DATA } from '../data/editorialData';

gsap.registerPlugin(ScrollTrigger);

export default function Atelier({ onNavigate }) {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.atelier-stagger',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.to(curtainRef.current, {
        scaleY: 0,
        duration: 1.15,
        ease: 'expo.inOut',
        scrollTrigger: {
          trigger: '.atelier__frame',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        imgRef.current,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: '.atelier__frame',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="escritorio" ref={sectionRef} className="atelier">
      <div className="container atelier__grid">
        <div className="atelier__statement-col">
          <span className="eyebrow atelier-stagger">
            <span className="eyebrow-rule" />
            <span>{ATELIER_DATA.eyebrow}</span>
          </span>

          <h2 className="atelier__heading atelier-stagger">
            {ATELIER_DATA.heading}
          </h2>

          <div className="atelier__body-wrap atelier-stagger">
            {ATELIER_DATA.paragraphs.map((p, idx) => (
              <p key={idx} className="atelier__body">
                {p}
              </p>
            ))}
          </div>

          <div className="atelier__metrics atelier-stagger">
            {ATELIER_DATA.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="metric__value">{metric.value}</div>
                <div className="metric__label">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="atelier-stagger">
            <a
              href="#servicos"
              className="btn-editorial"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#servicos');
              }}
            >
              <span className="btn-editorial__label">Imóveis · Investimento · Global</span>
              <span className="btn-editorial__icon">
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </span>
            </a>
          </div>
        </div>

        <div className="atelier__visual-col">
          <div className="media-frame atelier__frame">
            <div ref={curtainRef} className="media-curtain" aria-hidden="true" />
            <div ref={imgRef} className="media-parallax">
              <img
                src={ATELIER_DATA.image}
                alt={ATELIER_DATA.imageAlt}
                loading="lazy"
              />
            </div>
          </div>
          <div className="atelier__caption">
            <span>{ATELIER_DATA.captionLeft}</span>
            <span>{ATELIER_DATA.captionRight}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
