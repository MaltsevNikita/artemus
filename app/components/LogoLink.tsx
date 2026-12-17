'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Логотип в шапке — ссылка на главную страницу */
export default function LogoLink() {
  const pathname = usePathname();

  return (
    <Link
      className="logo"
      href="/"
      aria-label="Артемус — на главную страницу"
      onClick={(event) => {
        // Уже на главной: перехода не будет, поэтому просто прокручиваем наверх
        if (pathname === '/') {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }}
    >
      <span className="ball">⚽</span> АРТЕМУС
    </Link>
  );
}
