import { cn } from "@/components/site";

/** Line · diamond · fleuron · diamond · line divider (design-spec §3.13). */
export function Ornament({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={cn("mx-auto flex w-full max-w-[240px] justify-center", tone === "dark" ? "text-candle" : "text-gilt", className)}
    >
      <svg viewBox="0 0 240 20" className="h-5 w-full" fill="none" stroke="currentColor">
        <line x1="0" y1="10" x2="92" y2="10" strokeWidth="1" />
        <path d="M98 10 L102 6 L106 10 L102 14 Z" fill="currentColor" stroke="none" />
        <text
          x="120"
          y="15"
          textAnchor="middle"
          fontSize="16"
          fill="currentColor"
          stroke="none"
          fontFamily="Georgia, serif"
        >
          ❦
        </text>
        <path d="M134 10 L138 6 L142 10 L138 14 Z" fill="currentColor" stroke="none" />
        <line x1="148" y1="10" x2="240" y2="10" strokeWidth="1" />
      </svg>
    </div>
  );
}
