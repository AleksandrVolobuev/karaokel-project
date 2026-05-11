import { benefits } from "../data";
import { assetPath } from "../lib/assetPath";

export function Benefits() {
  return (
    <section className="section benefits" id="benefits">
      <div className="section__header">
        <p className="section__eyebrow">Nasze zalety</p>
        <h2 className="section__title">Dlaczego goście wybierają nas</h2>
      </div>

      <div className="benefits__grid">
        {benefits.map((benefit) => (
          <article className="benefits__card" key={benefit.title}>
            <img className="benefits__icon" src={assetPath(benefit.icon)} alt="" />
            <h3 className="benefits__title">{benefit.title}</h3>
            <p className="benefits__text">{benefit.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
