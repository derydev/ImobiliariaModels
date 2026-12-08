import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/editorialData';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['Todos', 'Residências', 'Coberturas', 'Refúgios'];

export default function Portfolio({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const sectionRef = useRef(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'Todos') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts = { Todos: PROJECTS.length };
    PROJECTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const plates = gsap.utils.toArray('.project-plate');

      plates.forEach((plate) => {
        const curtain = plate.querySelector('.media-curtain');
        const parallax = plate.querySelector('.media-parallax');
        const info = plate.querySelector('.project-plate__info');

        if (curtain) {
          gsap.fromTo(
            curtain,
            { scaleY: 1 },
            {
              scaleY: 0,
              duration: 1.05,
              ease: 'expo.inOut',
              scrollTrigger: {
                trigger: plate,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }

        if (parallax) {
          gsap.fromTo(
            parallax,
            { yPercent: -4.5 },
            {
              yPercent: 4.5,
              ease: 'none',
              scrollTrigger: {
                trigger: plate,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (info) {
          gsap.fromTo(
            info,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: plate,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [visibleProjects]);

  return (
    <section id="portfolio" ref={sectionRef} className="portfolio">
      <div className="container">
        <div className="portfolio__header">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-rule" />
              <span>02 · Portfólio Portugal &amp; Europa</span>
            </span>
            <h2 className="portfolio__title">
              Ativos <em>singulares</em>
            </h2>
          </div>

          <div className="portfolio__filters" role="tablist" aria-label="Filtrar imóveis por tipologia">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <span className="filter-pill__count">
                  {String(categoryCounts[category] || 0).padStart(2, '0')}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio__editorial-list">
          {visibleProjects.map((project, index) => {
            const isReversed = index % 2 === 1;
            const isPortrait = project.orientation === 'portrait';

            return (
              <article
                key={project.id}
                className={`project-plate ${isReversed ? 'project-plate--reversed' : ''} ${
                  isPortrait ? 'project-plate--portrait' : ''
                }`}
              >
                <div
                  className="project-plate__media-wrap"
                  data-cursor="dossier"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  aria-label={`Ver dossiê de ${project.title}`}
                >
                  <div className="media-frame project-plate__frame">
                    <div className="media-curtain" aria-hidden="true" />
                    <div className="media-parallax">
                      <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    </div>
                  </div>
                  <span className="project-plate__badge">{project.status}</span>
                  <span className="project-plate__hover-pill">
                    <span>Inspecionar Dossiê</span>
                    <ArrowUpRight size={13} strokeWidth={1.6} />
                  </span>
                </div>

                <div className="project-plate__info">
                  <span className="project-plate__index">
                    {project.index} / {project.category}
                  </span>
                  <h3 className="project-plate__title">{project.title}</h3>
                  <span className="project-plate__location">{project.location}</span>
                  <p className="project-plate__desc">{project.summary}</p>

                  <div className="project-plate__specs">
                    <div>
                      <div className="spec-item__label">Área Privativa</div>
                      <div className="spec-item__val">{project.area}</div>
                    </div>
                    <div>
                      <div className="spec-item__label">Configuração</div>
                      <div className="spec-item__val">{project.suites}</div>
                    </div>
                    <div>
                      <div className="spec-item__label">Implantação</div>
                      <div className="spec-item__val">{project.lot}</div>
                    </div>
                    <div>
                      <div className="spec-item__label">Valor</div>
                      <div className="spec-item__val">{project.price}</div>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      className="link-architectural"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>Solicitar Dossiê Completo</span>
                      <ArrowUpRight size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
