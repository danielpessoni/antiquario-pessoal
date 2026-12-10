import { Link } from '@tanstack/react-router'
import { getStoreConfig } from '../data/store'
import { ImagePlaceholder } from './ImagePlaceholder'

export function Hero() {
  const hero = getStoreConfig().hero

  return (
    <section className="relative h-[500px] overflow-hidden rounded-[20px]">
      <ImagePlaceholder
        label="Imagem de capa do acervo"
        hint="Foto futura — substituir por uma imagem real"
        tone="dark"
        className="rounded-[20px]"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
        <div className="max-w-2xl text-white">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em]">
            {hero.eyebrow}
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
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
              Explorar Acervo
            </Link>
            <Link
              to="/about"
              className="rounded-full border border-white px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Sobre o Acervo
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
