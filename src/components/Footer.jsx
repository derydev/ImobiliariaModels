import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/editorialData';

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__tagline">
              {BRAND.pillarLine}. Curadoria europeia com sede em Lisboa.
            </p>
          </div>

          <div>
            <div className="footer__col-title">Navegação</div>
            <div className="footer__links">
              <a href="#escritorio" onClick={(e) => { e.preventDefault(); onNavigate?.('#escritorio'); }}>
                Sede em Lisboa
              </a>
              <a href="#portfolio" onClick={(e) => { e.preventDefault(); onNavigate?.('#portfolio'); }}>
                Portfólio Europeu
              </a>
              <a href="#servicos" onClick={(e) => { e.preventDefault(); onNavigate?.('#servicos'); }}>
                Imóveis · Investimento · Global
              </a>
              <a href="#diferenciais" onClick={(e) => { e.preventDefault(); onNavigate?.('#diferenciais'); }}>
                Diferenciais
              </a>
            </div>
          </div>

          <div>
            <div className="footer__col-title">Mercados</div>
            <div className="footer__links">
              <span>Lisboa · Avenida da Liberdade &amp; Lapa</span>
              <span>Cascais · Estoril · Comporta</span>
              <span>Porto · Foz do Douro</span>
              <span>Eixo Europeu · Madrid · Paris · Londres</span>
            </div>
          </div>

          <div>
            <div className="footer__col-title">Conexões</div>
            <div className="footer__links">
              <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <span>Instagram ({BRAND.handle})</span>
                <ArrowUpRight size={13} strokeWidth={1.5} />
              </a>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <span>{BRAND.phone}</span>
            </div>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          GCM IMOBILIÁRIA
        </div>

        <div className="footer__bottom">
          <span>© 2026 {BRAND.name} · {BRAND.license}</span>
          <span>Lisboa · Portugal · Europa</span>
          <button
            type="button"
            className="link-architectural"
            onClick={() => onNavigate?.('#hero')}
          >
            <span>Voltar ao topo</span>
            <ArrowUp size={13} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
