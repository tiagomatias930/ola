import { impactItems } from '../data/landingPage';

export default function Impact() {
  return (
    <section className="section impact-section" id="impacto">
      <div className="section-heading">
        <p className="eyebrow">Impacto esperado</p>
        <h2>
          Formar cidadãos mais conscientes, profissionais mais preparados e organizações mais
          resilientes.
        </h2>
      </div>

      <div className="impact-cards">
        {impactItems.map((item) => (
          <article className="impact-card" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
