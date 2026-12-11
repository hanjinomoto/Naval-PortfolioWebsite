import { cn } from "@/components/site";
import { Emblem } from "./Emblem";

/** Wax seal with the embossed emblem (design-spec §3.12). Decorative. */
export function Seal({ uid, className }: { uid: string; className?: string }) {
  return (
    <div className={cn("wax-seal h-20 w-20 lg:h-24 lg:w-24", className)} aria-hidden="true">
      <Emblem uid={uid} className="h-[68%] w-[68%]" />
    </div>
  );
}
