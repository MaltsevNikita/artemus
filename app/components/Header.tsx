import LogoLink from './LogoLink';

export default function Header() {
  return (
    <header>
      <div className="container nav">
        <LogoLink />
        <nav className="nav-links">
          <a href="#courses">Курсы</a>
          <a href="#how">Как это работает</a>
          <a href="#footer">Контакты</a>
        </nav>
      </div>
    </header>
  );
}
