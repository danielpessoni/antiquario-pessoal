import { ImageIcon } from 'lucide-react'

interface ImagePlaceholderProps {
  label: string
  hint?: string
  className?: string
  tone?: 'warm' | 'dark'
}

export function ImagePlaceholder({
  label,
  hint = 'Foto futura do acervo',
  className = '',
  tone = 'warm',
}: ImagePlaceholderProps) {
  const toneClasses =
    tone === 'dark'
      ? 'bg-footer-bg text-surface-alt border-white/20'
      : 'bg-surface-alt text-heading border-border'

  return (
    <div
      role="img"
      aria-label={`${label}. ${hint}`}
      className={`flex h-full min-h-40 w-full flex-col items-center justify-center rounded-2xl border border-dashed px-6 text-center ${toneClasses} ${className}`}
    >
      <ImageIcon aria-hidden="true" className="mb-3 h-8 w-8 opacity-70" />
      <span className="font-display text-xl font-semibold">{label}</span>
      <span className="mt-1 text-xs opacity-75">{hint}</span>
    </div>
  )
}
