import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Metrics } from './components/Metrics';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Metrics />
        <Experience />
        <Skills />
        <Credentials />
      </main>
      <Contact />
    </>
  );
}
