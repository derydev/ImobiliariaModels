import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function ArchitecturalCursor() {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState('');
  const [variant, setVariant] = useState('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer || !cursorRef.current) return;

    const el = cursorRef.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      if (!visible) setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const mediaTrigger = target.closest('[data-cursor="dossier"]');
      const interactive = target.closest('a, button, input, select, textarea, [role="button"]');

      if (mediaTrigger) {
        setVariant('media');
        setLabel('Dossiê');
      } else if (interactive) {
        setVariant('interactive');
        setLabel('');
      } else {
        setVariant('default');
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [visible]);

  return (
    <div
      ref={cursorRef}
      className={`arch-cursor arch-cursor--${variant} ${visible ? 'is-visible' : ''}`}
      aria-hidden="true"
    >
      {label && <span className="arch-cursor__label">{label}</span>}
    </div>
  );
}
