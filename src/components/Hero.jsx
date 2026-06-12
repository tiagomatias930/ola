export default function Hero() {
  return (
    <section className="hero section">
      <div className="hero-copy">
        <p className="eyebrow">Construindo uma cultura de segurança digital em Angola</p>
        <h1>Uma plataforma para transformar literacia digital em capacidade real.</h1>
        <p className="lead">
          Todos os dias estudamos, trabalhamos, comunicamos e fazemos transações online. O
          crescimento digital traz oportunidades, mas também abre espaço para phishing, roubo de
          dados, fraudes e ataques informáticos.
        </p>
        <p className="lead">
          O CyberAngola junta educação, comunidade e mentoria para apoiar escolas, estudantes,
          profissionais e organizações.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#solucao">
            Conhecer a solução
          </a>
          <a className="button button-secondary" href="#impacto">
            Ver o impacto
          </a>
        </div>

        <div className="hero-metrics" aria-label="Destaques da plataforma">
          <article>
            <strong>3 níveis</strong>
            <span>Aprendizagem básica, intermédia e avançada</span>
          </article>
          <article>
            <strong>5 pilares</strong>
            <span>Aprender, jogar, colaborar, mentorar e alertar</span>
          </article>
          <article>
            <strong>1 comunidade</strong>
            <span>Especialistas, estudantes e cidadãos lado a lado</span>
          </article>
        </div>

        <div className="trust-band" aria-label="Público-alvo da plataforma">
          <span>Foco educacional</span>
          <span>Comunidade angolana</span>
          <span>Aprendizagem prática</span>
        </div>
      </div>

      <aside className="hero-panel">
        <div className="panel-badge">CyberAngola</div>
        <h2>Segurança digital com educação, rotina e comunidade.</h2>
        <p>
          A plataforma nasce para tornar o conhecimento acessível, prático e colaborativo,
          ligando educação, comunidade e ação concreta.
        </p>
        <ul className="check-list">
          <li>Consciencialização contínua</li>
          <li>Aprendizagem ao próprio ritmo</li>
          <li>Partilha de conhecimento com impacto real</li>
        </ul>
      </aside>
    </section>
  );
}
