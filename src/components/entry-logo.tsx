/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import { withBasePath } from "@/lib/basePath";
import { getIcon } from "@/lib/icons-map";

const frame =
  "size-8 md:size-10 border rounded-full shadow ring-2 ring-border flex-none";

/** Round badge for a timeline entry: a logo image if given, else an icon. */
export default function EntryLogo({
  src,
  icon,
  alt,
}: {
  src?: string;
  icon?: string;
  alt: string;
}) {
  const [imageError, setImageError] = useState(false);

  if (src && !imageError) {
    return (
      <img
        src={withBasePath(src)}
        alt={alt}
        className={`${frame} p-0.5 bg-white overflow-hidden object-contain`}
        onError={() => setImageError(true)}
      />
    );
  }

  return (
    <div
      className={`${frame} bg-muted text-muted-foreground flex items-center justify-center`}
      aria-hidden
    >
      {icon ? getIcon(icon, "size-4 md:size-5") : null}
    </div>
  );
}
