import { Reveal } from './Reveal';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
}

/** En-tête commun des pages intérieures (porte le seul <h1> de la page). */
export function PageHero({ eyebrow, title, lead }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-ink-700">
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="container-page relative py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-fog-50 text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-fog-300">{lead}</p>
        </Reveal>
      </div>
    </section>
  );
}
