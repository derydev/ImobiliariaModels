import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DIFFERENTIALS } from '../data/editorialData';

gsap.registerPlugin(ScrollTrigger);

export default function Differentials() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.diff-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.differentials__grid',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.architectural-quote__text',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.architectural-quote',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      <section id="diferenciais" className="differentials">
        <div className="container">
          <div className="differentials__top">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-rule" />
                <span>04 · Diferenciais</span>
              </span>
              <h2 className="differentials__title" style={{ marginTop: '1rem' }}>
                Um modelo construído sobre <em>critério</em>.
              </h2>
            </div>

            <p className="differentials__intro">
              Em um mercado orientado por volume, escolhemos a curadoria europeia. Cada operação combina leitura arquitetónica, disciplina financeira e proteção irrestrita do património.
            </p>
          </div>

          <div className="differentials__grid">
            {DIFFERENTIALS.map((item) => (
              <article key={item.num} className="diff-card">
                <span className="diff-card__num">{item.num}</span>
                <div>
                  <h3 className="diff-card__title">{item.title}</h3>
                  <p className="diff-card__text">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <aside className="architectural-quote" aria-label="Manifesto arquitetônico">
        <div className="container">
          <blockquote className="architectural-quote__text">
            “De Lisboa para a Europa, a verdadeira raridade de um imóvel está na solidez com que atravessa gerações.”
          </blockquote>
          <div className="architectural-quote__author">
            GCM Imobiliária · Imóveis | Investimento | Global
          </div>
        </div>
      </aside>
    </div>
  );
}
