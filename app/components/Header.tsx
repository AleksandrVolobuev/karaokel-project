import { navItems } from "../data";
import { assetPath } from "../lib/assetPath";
import { CtaButton } from "./CtaButton";

export function Header() {
  return (
    <header className="header">
      <a className="header__logo" href="#" aria-label="Strona główna">
        <img className="header__logo-image" src={assetPath("/group0.svg")} alt="Harizma" />
      </a>

      <nav className="header__nav" aria-label="Główna nawigacja">
        {navItems.map((item) => (
          <a className="header__nav-link" href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header__contacts">
        <a className="header__phone" href="tel:+48512345678">
          +48 512 345 678
        </a>
        <CtaButton variant="light">Zarezerwuj</CtaButton>
      </div>
    </header>
  );
}
