import { cn } from '@/lib/cn'
import { AnaMark } from './AnaMark'

export type AnaState = 'idle' | 'thinking' | 'responding'

const labels: Record<AnaState, string> = {
  idle: 'ANA pronta',
  thinking: 'ANA analisando',
  responding: 'ANA respondendo',
}

/**
 * Presença da ANA sem 3D: o ladrilho flutua devagar; ao analisar, um anel gira em volta;
 * ao responder, um brilho rosado pulsa. Tudo some com prefers-reduced-motion.
 */
export function AnaPresence({ state = 'idle', size = 160, className }: { state?: AnaState; size?: number; className?: string }) {
  const tile = Math.round(size * 0.62)
  return (
    <div role="img" aria-label={labels[state]} className={cn('relative grid shrink-0 place-items-center', className)} style={{ width: size, height: size }}>
      {/* Halo */}
      <span
        aria-hidden
        className={cn('absolute rounded-full transition-opacity duration-500', state === 'responding' ? 'ana-glow opacity-100' : 'opacity-60')}
        style={{ inset: size * 0.08, background: 'radial-gradient(closest-side, oklch(from var(--color-brand-300) l c h / 0.55), transparent)' }}
      />
      {/* Anel de "pensando" */}
      <span
        aria-hidden
        className={cn('absolute rounded-full transition-opacity duration-300', state === 'thinking' ? 'ana-spin opacity-100' : 'opacity-0')}
        style={{
          inset: size * 0.1,
          background: 'conic-gradient(from 0deg, transparent 0 55%, var(--color-brand-400) 85%, var(--color-brand-600))',
          mask: 'radial-gradient(closest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))',
        }}
      />
      <span className="ana-float relative" style={{ filter: 'drop-shadow(0 10px 18px oklch(from var(--color-brand-700) l c h / 0.25))' }}>
        <AnaMark size={tile} />
      </span>
    </div>
  )
}
