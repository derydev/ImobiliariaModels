import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BRAND } from '../data/editorialData';

const NAV_ITEMS = [
  { label: 'Escritório', href: '#escritorio' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Diferenciais', href: '#diferenciais' },
];

export default function Header({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    if (onNavigate) onNavigate(href);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a
            href="#hero"
            className="brand-mark"
            onClick={(e) => handleLinkClick(e, '#hero')}
            aria-label="GCM Imobiliária — Início"
          >
            <span className="brand-mark__mono">{BRAND.shortName}</span>
            <span className="brand-mark__sub">Imobiliária</span>
          </a>

          <nav className="header-nav" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="header-nav__link"
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href="#contato"
              className="header-cta"
              onClick={(e) => handleLinkClick(e, '#contato')}
            >
              <span>Atendimento</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
            >
              <span>Menu</span>
              <Menu size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-drawer__top">
          <span className="brand-mark">
            <span className="brand-mark__mono">{BRAND.shortName}</span>
            <span className="brand-mark__sub">Imobiliária</span>
          </span>
          <button
            type="button"
            className="menu-toggle"
            style={{ display: 'inline-flex' }}
            onClick={() => setMenuOpen(false)}
            aria-label="Fechar menu"
          >
            <span>Fechar</span>
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="mobile-drawer__links" aria-label="Navegação móvel">
          {[...NAV_ITEMS, { label: 'Contato Privado', href: '#contato' }].map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer__link"
              onClick={(e) => handleLinkClick(e, item.href)}
            >
              <span className="mobile-drawer__num">0{idx + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-drawer__footer">
          <div>
            <div>{BRAND.handle}</div>
            <div>Lisboa · Portugal &amp; Europa</div>
          </div>
          <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" className="link-architectural">
            Instagram
            <ArrowUpRight size={13} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </>
  );
}
