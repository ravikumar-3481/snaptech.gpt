import { useState } from "react";

import { cn } from "@/lib/utils";

/** A 4:5 cover that is cropped, never stretched. Shows the title on a soft tile when there is no image. */
export function Cover({
  src,
  title,
  priority = false,
  sizes,
  className,
}: {
  src: string;
  title: string;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  const [broken, setBroken] = useState(false);
  const showImage = src !== "" && !broken;

  return (
    <div className={cn("relative aspect-[4/5] w-full overflow-hidden bg-muted", className)}>
      {showImage ? (
        <img
          src={src}
          alt=""
          width={800}
          height={1000}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setBroken(true)}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div className="cover-fallback absolute inset-0 flex items-end p-5">
          <span className="font-display text-3xl italic leading-tight text-foreground">{title}</span>
        </div>
      )}
    </div>
  );
}
