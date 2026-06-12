import { features } from '../data/landingPage';

export default function Solution() {
  return (
    <section className="section solution-section" id="solucao">
      <div className="section-heading">
        <p className="eyebrow">A solução</p>
        <h2>Uma plataforma colaborativa para educar, envolver e capacitar.</h2>
      </div>
      <div className="solution-card">
        <p>
          O CyberAngola reúne conteúdos, desafios, eventos e mentoria num ecossistema pensado para
          aproximar pessoas e fortalecer competências.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.index}>
            <div className="feature-index">{feature.index}</div>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
