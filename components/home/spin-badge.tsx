import { ArrowDown } from "lucide-react"

/** A round badge with text running around its edge; it turns slowly and links to the work. */
export function SpinBadge({ text, href }: { text: string; href: string }) {
  return (
    <a href={href} className="spin-badge group relative grid size-28 place-items-center rounded-full bg-paper sm:size-32" aria-label="Scroll to my work">
      <svg viewBox="0 0 120 120" className="spin-text absolute inset-0 h-full w-full" aria-hidden>
        <defs><path id="badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
        <text className="fill-ink" fontSize="10" fontWeight="700">
          <textPath href="#badge-circle" textLength={2 * Math.PI * 46 - 4} lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="grid size-11 place-items-center rounded-full bg-marigold text-[#1b2028] transition-transform duration-300 group-hover:translate-y-1">
        <ArrowDown size={20} aria-hidden />
      </span>
    </a>
  )
}
