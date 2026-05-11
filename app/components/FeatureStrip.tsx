import { quickFacts } from "../data";
import { assetPath } from "../lib/assetPath";

export function FeatureStrip() {
  return (
    <section className="feature-strip" aria-label="Najważniejsze zalety">
      {quickFacts.map((fact) => (
        <article className="feature-strip__item" key={fact.title}>
          <img className="feature-strip__icon" src={assetPath(fact.icon)} alt="" />
          <span className="feature-strip__line" />
          <h2 className="feature-strip__title">{fact.title}</h2>
        </article>
      ))}
    </section>
  );
}
