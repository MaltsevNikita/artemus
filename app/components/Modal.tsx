'use client';

import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';

type Props = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
};

/**
 * Оверлей с блокировкой фонового скролла (как в исходной странице:
 * position:fixed + запоминание scrollY для iOS).
 */
export default function Modal({ open, onClose, children }: Props) {
  const scrollY = useRef(0);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    scrollY.current = window.scrollY;
    document.body.style.top = `-${scrollY.current}px`;
    document.body.classList.add('modal-open');

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
      document.body.style.top = '';
      window.scrollTo(0, scrollY.current);
    };
  }, [open]);

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target === event.currentTarget || target.closest('[data-close]')) onClose();
  };

  return (
    <div
      className={`overlay${open ? ' show' : ''}`}
      role="dialog"
      aria-modal="true"
      onClick={handleOverlayClick}
    >
      <div className="modal">{children}</div>
    </div>
  );
}
