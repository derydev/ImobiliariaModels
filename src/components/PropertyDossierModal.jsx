import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, X } from 'lucide-react';

export default function PropertyDossierModal({ project, onClose, onInquire }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    gsap.fromTo(
      panelRef.current,
      { x: 48, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.55, ease: 'expo.out' }
    );

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="dossier-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div ref={panelRef} className="dossier-panel" data-lenis-prevent>
        <div className="dossier-panel__top">
          <span className="eyebrow">
            <span className="eyebrow-rule" />
            <span>Dossiê Técnico · {project.index}</span>
          </span>

          <button type="button" className="dossier-panel__close" onClick={onClose}>
            <span>Fechar</span>
            <X size={14} strokeWidth={1.5} />
          </button>
        </div>

        <div>
          <span className="project-plate__location">{project.location}</span>
          <h2 id="dossier-title" className="project-plate__title" style={{ marginTop: '0.4rem' }}>
            {project.title}
          </h2>
        </div>

        <div className="media-frame dossier-panel__hero">
          <img src={project.image} alt={project.imageAlt} />
        </div>

        <p className="project-plate__desc">{project.summary}</p>

        <div className="dossier-panel__grid">
          <div>
            <div className="spec-item__label">Área Privativa</div>
            <div className="spec-item__val">{project.area}</div>
          </div>
          <div>
            <div className="spec-item__label">Implantação</div>
            <div className="spec-item__val">{project.lot}</div>
          </div>
          <div>
            <div className="spec-item__label">Configuração</div>
            <div className="spec-item__val">{project.suites}</div>
          </div>
          <div>
            <div className="spec-item__label">Assinatura</div>
            <div className="spec-item__val">{project.architect}</div>
          </div>
          <div>
            <div className="spec-item__label">Disponibilidade</div>
            <div className="spec-item__val">{project.status}</div>
          </div>
          <div>
            <div className="spec-item__label">Investimento</div>
            <div className="spec-item__val">{project.price}</div>
          </div>
        </div>

        <div>
          <div className="spec-item__label" style={{ marginBottom: '0.85rem' }}>
            Especificações Arquitetónicas
          </div>
          <ul className="dossier-panel__highlights">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
          <button
            type="button"
            className="btn-editorial"
            onClick={() => onInquire(project)}
          >
            <span className="btn-editorial__label">Agendar Visita Privada</span>
            <span className="btn-editorial__icon">
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
