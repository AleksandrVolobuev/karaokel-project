import { bookingSteps } from "../data";
import { assetPath } from "../lib/assetPath";
import { CtaButton } from "./CtaButton";

export function BookingSteps() {
  return (
    <section className="section booking" id="booking">
      <div className="section__header section__header--split">
        <div>
          <p className="section__eyebrow">Rezerwacja</p>
          <h2 className="section__title">Jak zarezerwować salę?</h2>
        </div>
        <CtaButton>Przejdź do chatbota</CtaButton>
      </div>

      <div className="booking__steps">
        {bookingSteps.map((step, index) => (
          <article className="booking__step" key={step.title}>
            <span className="booking__number">{index + 1}</span>
            <img className="booking__preview" src={assetPath(step.image)} alt="" />
            <div className="booking__content">
              <img className="booking__icon" src={assetPath(step.icon)} alt="" />
              <h3 className="booking__title">{step.title}</h3>
              <p className="booking__text">{step.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
