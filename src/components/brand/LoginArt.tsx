import { cn } from '@/lib/cn'
import { AnaMark } from './AnaMark'

/** Painel do login: composição tipográfica com o "A" rosado, em vez da balança 3D. */
export function LoginArt({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('size-full overflow-hidden', className)}>
      {/* "A" gigante de fundo */}
      <span className="absolute -top-[8%] -right-[6%] font-serif leading-none text-paper-white/[0.07] italic select-none" style={{ fontSize: '72vh' }}>
        A
      </span>
      {/* Ladrilhos em leque */}
      <div className="absolute top-[18%] left-1/2 -translate-x-1/2">
        <div className="relative size-[260px]">
          <span className="absolute inset-0 rotate-[-14deg] rounded-[78px] bg-paper-white/10" />
          <span className="absolute inset-0 rotate-[-6deg] rounded-[78px] bg-paper-white/15" />
          <span className="ana-float absolute inset-0 grid place-items-center">
            <AnaMark size={260} />
          </span>
        </div>
      </div>
    </div>
  )
}
