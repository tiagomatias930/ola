import Header from './components/Header';
import Hero from './components/Hero';
import Challenge from './components/Challenge';
import Solution from './components/Solution';
import Impact from './components/Impact';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="page-shell">
      <div className="ambient ambient-1" />
      <div className="ambient ambient-2" />
      <Header />
      <main>
        <Hero />
        <Challenge />
        <Solution />
        <Impact />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
