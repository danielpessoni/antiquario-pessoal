import { Link } from '@tanstack/react-router'
import { getStoreConfig } from '../data/store'
import capaUrl from '../products/images/site/capa.jpg'

export function Hero() {
  const hero = getStoreConfig().hero

  return (
    <section aria-labelledby="hero-heading">
      <div className="relative h-[500px] overflow-hidden rounded-[20px]">
        <img
          src={capaUrl}
          alt="Imagem de capa do acervo"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
          <div className="max-w-2xl text-white">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em]">
              {hero.eyebrow}
            </p>
            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold leading-tight md:text-6xl"
            >
              {hero.title}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-90 md:text-base">
              {hero.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-heading hover:bg-surface-alt"
              >
                Montar minha lista de interesse
              </Link>
              <Link
                to="/about"
                className="rounded-full border border-white px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Entender como funciona
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-[20px] bg-background p-6 shadow-sm md:p-8">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Como funciona
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-heading">
            Um catálogo para indicar o que despertou seu interesse
          </h2>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {[
            ['1', 'Explore o acervo', 'Veja as peças e seus detalhes.'],
            ['2', 'Marque os itens', 'Monte uma lista com os itens de interesse.'],
            [
              '3',
              'Converse pelo WhatsApp',
              'Consulte disponibilidade, valores e condições.',
            ],
          ].map(([number, title, description]) => (
            <li
              key={number}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-sm font-bold text-white">
                {number}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-heading">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
