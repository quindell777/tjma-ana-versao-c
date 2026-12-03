import { cn } from '@/lib/cn'

/**
 * Marca da Versão C: um "A" em serifa de display sobre um ladrilho rosado.
 * Sem 3D — é a mesma peça em todos os tamanhos (avatar, menu, destaque).
 */
export function AnaMark({ size = 36, pulse = false, className }: { size?: number; pulse?: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('relative inline-grid shrink-0 place-items-center overflow-hidden', pulse && 'motion-safe:animate-pulse', className)}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.3,
        background: 'linear-gradient(150deg, var(--color-brand-100) 0%, var(--color-brand-200) 100%)',
        boxShadow: 'inset 0 0 0 1px oklch(from var(--color-brand-300) l c h / 0.5)',
      }}
    >
      <span
        className="font-serif text-brand-700 italic"
        style={{ fontSize: size * 0.72, lineHeight: 1, transform: `translate(${-size * 0.02}px, ${size * 0.04}px)` }}
      >
        A
      </span>
    </span>
  )
}

/** Logotipo completo: marca + "Ana" + selo TJMA. */
export function Logo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <AnaMark size={size} />
      <span className="flex items-baseline gap-2">
        <span className="font-serif leading-none" style={{ fontSize: size * 0.72 }}>Ana</span>
        <span className="text-[10px] font-w480 tracking-[0.2em] text-brand-600 uppercase">TJMA</span>
      </span>
    </span>
  )
}
