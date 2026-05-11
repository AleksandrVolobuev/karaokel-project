import { assetPath } from "../lib/assetPath";
import { CtaButton } from "./CtaButton";

export function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="footer__media" aria-hidden="true">
        <img className="footer__image" src={assetPath("/htb-1-g-m-11.png")} alt="" />
        <img className="footer__shoe" src={assetPath("/_15.png")} alt="" />
      </div>

      <div className="footer__content">
        <img className="footer__logo" src={assetPath("/group1.svg")} alt="Harizma" />
        <p className="footer__note">
          W naszym lokalu jest belgijska wykładzina. Przy wejściu wydajemy
          indywidualnie zapakowane kapcie, w które trzeba się przebrać.
        </p>

        <div className="footer__contacts">
          <a className="footer__contact" href="https://maps.google.com/?q=ul.+Długa+42+Gdańsk">
            <img src={assetPath("/icons-8-marker-11.svg")} alt="" />
            Gdańsk, ul. Długa 42
          </a>
          <span className="footer__contact">
            <img src={assetPath("/icons-8-calendar-1-10.svg")} alt="" />
            Pon - Nd, całą dobę
          </span>
          <a className="footer__contact" href="tel:+48512345678">
            <img src={assetPath("/icons-8-shake-phone-11.svg")} alt="" />
            +48 512 345 678
          </a>
        </div>

        <div className="footer__actions">
          <CtaButton>Zarezerwuj salę</CtaButton>
          <a className="footer__telegram" href="https://t.me/fh_harizma_bot">
            <img src={assetPath("/icons-8-telegram-app-10.svg")} alt="" />
            Skontaktuj się z nami
          </a>
        </div>
      </div>
    </footer>
  );
}
