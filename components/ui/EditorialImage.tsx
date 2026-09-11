import Image from "next/image";
import { cn, shopifyImage } from "@/lib/utils";

export type Treatment = "none" | "warm" | "duotone" | "blush" | "deep";

/**
 * A product photograph used as an editorial element.
 *
 * Handles the two things that make Vanity's catalogue work as art direction:
 * a colour treatment (so twenty near-identical shots share one palette) and a
 * focal crop (so the same photograph can read as a full view in one slot and a
 * macro detail in another).
 *
 * Source images are all 1080x1350. `zoom` above ~1.6 starts to soften on a
 * retina screen, so the macro crops below are kept small on the page where the
 * pixel budget still holds up.
 *
 * Never use this for a product card — see the note in globals.css.
 */
export function EditorialImage({
  src,
  alt = "",
  treatment = "warm",
  focal = "50% 45%",
  zoom = 1,
  grain = false,
  width = 900,
  sizes,
  priority = false,
  className,
  children,
}: {
  src: string;
  alt?: string;
  treatment?: Treatment;
  /** object-position, i.e. which part of the frame to keep. */
  focal?: string;
  /** Scale applied to the image inside its frame. 1 = no crop. */
  zoom?: number;
  grain?: boolean;
  /** Width requested from Shopify's CDN. Capped at the 1080px source. */
  width?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Content layered over the image — headings, tags. */
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "tr",
        treatment !== "none" && `tr-${treatment}`,
        grain && "grain",
        className,
      )}
    >
      <Image
        src={shopifyImage(src, Math.min(width, 1080))}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{
          objectPosition: focal,
          transform: zoom === 1 ? undefined : `scale(${zoom})`,
          // Scaling about the element centre would drag every crop back to the
          // middle of the frame and undo `focal` — anchoring the origin to the
          // same point is what makes a real zoom-into-detail possible.
          transformOrigin: zoom === 1 ? undefined : focal,
        }}
      />
      {children && <div className="relative z-3">{children}</div>}
    </div>
  );
}
