import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../data/editorialData';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const sectionRef = useRef(null);
  const curtainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(curtainRef.current, {
        scaleY: 0,
        duration: 1.15,
        ease: 'expo.inOut',
        scrollTrigger: {
          trigger: '.services__visual',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.fromTo(
        '.service-row',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.services__list',
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="servicos" ref={sectionRef} className="services">
      <div className="container services__grid">
        <div className="services__sticky-col">
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow-rule" />
            <span>03 · Imóveis · Investimento · Global</span>
          </span>

          <h2 className="services__heading">
            Padrão europeu de <em>assessoria</em> privada.
          </h2>

          <div className="media-frame media-frame--dark services__visual">
            <div ref={curtainRef} className="media-curtain media-curtain--dark" aria-hidden="true" />
            <img
              src="/images/test-stair.jpg"
              alt="Geometria minimalista em pedra natural e concreto arquitetônico"
              loading="lazy"
            />
          </div>

          <div className="services__caption">
            <span>Padrão Europeu · Consultoria Independente</span>
            <span>Lisboa · UE</span>
          </div>
        </div>

        <div className="services__list" role="region" aria-label="Lista de serviços especializados">
          {SERVICES.map((service) => {
            const isActive = activeId === service.id;

            return (
              <div
                key={service.id}
                className={`service-row ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveId(isActive ? null : service.id)}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(isActive ? null : service.id);
                  }
                }}
              >
                <div className="service-row__head">
                  <span className="service-row__num">{service.num}</span>
                  <h3 className="service-row__title">{service.title}</h3>
                  <span className="service-row__toggle" aria-hidden="true">+</span>
                </div>

                <div className="service-row__body">
                  <div className="service-row__body-inner">
                    <p className="service-row__desc">{service.description}</p>
                    <div className="service-row__deliverables">
                      {service.deliverables.map((item) => (
                        <span key={item} className="service-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
