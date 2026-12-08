import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { BRAND, PROJECTS } from '../data/editorialData';

export default function Contact({ preselectedProject }) {
  const [formState, setFormState] = useState({
    name: '',
    contact: '',
    interest: 'Imóveis · Aquisição Privada',
    property: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProject) {
      setFormState((prev) => ({
        ...prev,
        interest: 'Dossiê de Propriedade',
        property: preselectedProject.title,
        message: `Gostaria de receber o dossiê completo e disponibilidade para visita privada ao imóvel ${preselectedProject.title}.`,
      }));
      setSubmitted(false);
    }
  }, [preselectedProject]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.contact.trim()) return;
    setSubmitted(true);
  };

  const whatsappText = formState.property
    ? `Olá, gostaria de solicitar atendimento privado sobre o imóvel ${formState.property} na GCM Imobiliária.`
    : 'Olá, gostaria de iniciar uma conversa reservada com a GCM Imobiliária.';
  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <section id="contato" className="contact">
      <div className="container contact__grid">
        <div>
          <span className="eyebrow eyebrow--light">
            <span className="eyebrow-rule" />
            <span>05 · Atendimento Privado</span>
          </span>

          <h2 className="contact__title">
            Inicie uma conversa <em>reservada</em>.
          </h2>

          <p className="contact__lead">
            Solicite o dossiê completo de propriedades em Portugal ou agende uma reunião privada na nossa sede em Lisboa para explorar oportunidades residenciais e de investimento na Europa.
          </p>

          <div className="contact__channels">
            <div>
              <div className="channel-label">Private Desk Lisboa</div>
              <a href={`mailto:${BRAND.email}`} className="channel-value link-architectural">
                {BRAND.email}
              </a>
            </div>

            <div>
              <div className="channel-label">Linha Direta</div>
              <a href="tel:+351213482910" className="channel-value link-architectural">
                {BRAND.phone}
              </a>
            </div>

            <div>
              <div className="channel-label">Instagram Oficial</div>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="channel-value link-architectural"
              >
                <span>{BRAND.handle}</span>
                <ArrowUpRight size={13} strokeWidth={1.5} />
              </a>
            </div>

            <div>
              <div className="channel-label">Sede · Lisboa</div>
              <span className="channel-value" style={{ fontSize: '0.88rem', opacity: 0.78 }}>
                {BRAND.address}
              </span>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="form-feedback" role="status">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-sand)' }}>
                <Check size={18} strokeWidth={1.6} />
                <span className="eyebrow eyebrow--light">Pedido registado</span>
              </div>
              <h3 className="form-feedback__title">
                Obrigado, {formState.name}.
              </h3>
              <p className="form-feedback__text">
                Um sócio-diretor da GCM Imobiliária em Lisboa entrará em contacto através de {formState.contact} com total confidencialidade.
              </p>
              <div style={{ marginTop: '0.75rem' }}>
                <button
                  type="button"
                  className="link-architectural"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({
                      name: '',
                      contact: '',
                      interest: 'Imóveis · Aquisição Privada',
                      property: '',
                      message: '',
                    });
                  }}
                >
                  Enviar novo pedido
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label className="field">
                  <span className="field__label">Nome completo</span>
                  <input
                    type="text"
                    required
                    className="field__input"
                    placeholder="O seu nome"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </label>

                <label className="field">
                  <span className="field__label">E-mail ou Telefone</span>
                  <input
                    type="text"
                    required
                    className="field__input"
                    placeholder="contacto@exemplo.pt / +351 9..."
                    value={formState.contact}
                    onChange={(e) => setFormState({ ...formState, contact: e.target.value })}
                  />
                </label>
              </div>

              <div className="form-row">
                <label className="field">
                  <span className="field__label">Área de interesse</span>
                  <select
                    className="field__select"
                    value={formState.interest}
                    onChange={(e) => setFormState({ ...formState, interest: e.target.value })}
                  >
                    <option value="Imóveis · Aquisição Privada">Imóveis · Aquisição Privada</option>
                    <option value="Investimento · Ativos Europeus">Investimento · Ativos Europeus</option>
                    <option value="Global Desk · Não Residentes">Global Desk · Não Residentes</option>
                    <option value="Dossiê de Propriedade">Dossiê de Propriedade</option>
                    <option value="Venda em Regime Off-Market">Venda em Regime Off-Market</option>
                  </select>
                </label>

                <label className="field">
                  <span className="field__label">Propriedade selecionada (opcional)</span>
                  <select
                    className="field__select"
                    value={formState.property}
                    onChange={(e) => setFormState({ ...formState, property: e.target.value })}
                  >
                    <option value="">Selecionar ativo do portfólio</option>
                    {PROJECTS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="field">
                <span className="field__label">Notas arquitetónicas ou perfil de investimento</span>
                <textarea
                  className="field__textarea"
                  placeholder="Localização pretendida em Portugal ou Europa, tipologia, horizonte de investimento ou preferência de reunião em Lisboa..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </label>

              <div className="contact-form__actions">
                <button type="submit" className="btn-editorial btn-editorial--light">
                  <span className="btn-editorial__label">Solicitar Atendimento Privado</span>
                  <span className="btn-editorial__icon">
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial btn-editorial--light btn-editorial--whatsapp"
                >
                  <span className="btn-editorial__label">Conversar pelo WhatsApp</span>
                  <span className="btn-editorial__icon">
                    <MessageCircle size={15} strokeWidth={1.5} />
                  </span>
                </a>
              </div>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
