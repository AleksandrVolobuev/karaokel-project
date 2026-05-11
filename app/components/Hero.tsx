import { assetPath } from "../lib/assetPath";
import { CtaButton } from "./CtaButton";

const reasons = ["Zaśpiewać i dobrze się bawić", "Odpocząć po pracy", "Spędzić czas ze znajomymi"];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__content">
        <p className="hero__eyebrow">Wynajmij salę karaoke dla 10 osób</p>
        <h1 className="hero__title">
          Weź alkohol
          <span>i jedzenie ze sobą</span>
        </h1>
        <div className="hero__location">
          <img src={assetPath("/icons-8-marker-10.svg")} alt="" />
          <span>Gdańsk, ul. Długa 42</span>
        </div>

        <div className="hero__actions">
          <CtaButton>Zarezerwuj online</CtaButton>
          <a className="hero__route" href="#contacts">
            Wyznacz trasę
          </a>
        </div>

        <ul className="hero__reasons">
          {reasons.map((reason) => (
            <li className="hero__reason" key={reason}>
              <img src={assetPath("/icons-8-verified-account-10.svg")} alt="" />
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="hero__media" aria-hidden="true">
        <img className="hero__pattern" src={assetPath("/div2.svg")} alt="" />
        <img className="hero__room" src={assetPath("/harizmahall-1-3-10.png")} alt="" />
        <img className="hero__dancer" src={assetPath("/dancer-png-111-10.png")} alt="" />
        <div className="hero__badge">
          <img src={assetPath("/icons-8-last-24-hours-10.svg")} alt="" />
          <span>Całą dobę</span>
          <strong>Można śpiewać głośno</strong>
        </div>
      </div>
    </section>
  );
}
