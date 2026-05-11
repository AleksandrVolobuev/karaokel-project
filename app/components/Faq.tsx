import { faqItems } from "../data";

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="section__header">
        <p className="section__eyebrow">Pytania i odpowiedzi</p>
        <h2 className="section__title">Przygotowaliśmy odpowiedzi na częste pytania</h2>
      </div>

      <div className="faq__list">
        {faqItems.map((item, index) => (
          <details className="faq__item" key={item.question} open={index === 0}>
            <summary className="faq__question">{item.question}</summary>
            <p className="faq__answer">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
