import { challengeItems } from '../data/landingPage';

export default function Challenge() {
  return (
    <section className="section split-section" id="desafio">
      <div className="section-heading">
        <p className="eyebrow">O maior desafio</p>
        <h2>O problema não é apenas tecnológico.</h2>
      </div>
      <div className="prose-card">
        <p>
          O verdadeiro desafio é construir uma cultura de segurança digital que chegue a toda a
          sociedade.
        </p>
        <p>
          Em Angola ainda existem barreiras na consciencialização, na formação contínua e na
          partilha de conhecimento em cibersegurança.
        </p>
      </div>
      <div className="challenge-grid">
        {challengeItems.map((item) => (
          <article className="info-card" key={item.number}>
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
