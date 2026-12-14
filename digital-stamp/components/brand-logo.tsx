import Image from "next/image";

export function BrandMark({ className = "size-10" }: { className?: string }) {
  return (
    <Image
      src="/brand/stampme-mark.svg"
      width={64}
      height={64}
      alt=""
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  );
}

export function BrandLogo({ subtitle }: { subtitle?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark className="size-10 transition-transform duration-150 motion-safe:group-hover:-rotate-3" />
      <span className="flex flex-col text-left">
        <span className="text-lg leading-tight font-bold tracking-tight text-foreground">Stampme</span>
        {subtitle && <span className="mt-1 text-xs text-muted-foreground">{subtitle}</span>}
      </span>
    </span>
  );
}
