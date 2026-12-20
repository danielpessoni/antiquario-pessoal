import { getStoreConfig } from '../data/store'
import capaSobreUrl from '../products/images/site/capa-sobre.png'

export function AboutPage() {
  const about = getStoreConfig().about

  return (
    <section className="container pt-28 md:pt-32">
      <div className="grid overflow-hidden rounded-[20px] bg-background md:min-h-[calc(100vh-8rem)] md:grid-cols-2">
        <img
          src={capaSobreUrl}
          alt="Coleção de brinquedos antigos e peças de jogos"
          className="min-h-[360px] w-full bg-surface-alt object-contain"
        />
        <div className="flex flex-col justify-center p-8 md:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            Sobre o acervo
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-heading md:text-6xl">
            {about.title}
          </h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-text-secondary">
            <p className="font-semibold text-heading">
              Este site não é uma loja online.
            </p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
