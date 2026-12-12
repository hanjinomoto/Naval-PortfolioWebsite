import { cn } from "@/components/site";
import { Emblem } from "./Emblem";
import { HufflepuffEmblem } from "./HufflepuffEmblem";

type SealProps = {
  uid: string;
  className?: string;
  /** "house": gold-and-black wax with the house emblem (intro-design-spec §B.3). */
  variant?: "default" | "house";
};

/** Wax seal with an embossed emblem (design-spec §3.12). Decorative. */
export function Seal({ uid, className, variant = "default" }: SealProps) {
  const house = variant === "house";
  return (
    <div
      className={cn("wax-seal h-20 w-20 @pg-lg:h-24 @pg-lg:w-24", house && "wax-seal-house", className)}
      aria-hidden="true"
    >
      {house ? (
        <HufflepuffEmblem
          uid={uid}
          variant="mono"
          simplified
          className="relative h-[56%] w-[47%]"
        />
      ) : (
        <Emblem uid={uid} className="h-[68%] w-[68%]" />
      )}
    </div>
  );
}
