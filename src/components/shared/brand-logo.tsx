import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface BrandLogoProps {
  className?: string;
  priority?: boolean;
}

export function BrandLogo({ className, priority = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap tracking-tight",
        className
      )}
    >
      <Image
        src="/logo-black.png"
        alt=""
        width={477}
        height={323}
        priority={priority}
        aria-hidden="true"
        className="h-8 w-auto bg-transparent object-contain dark:hidden"
      />
      <Image
        src="/logo-white.png"
        alt=""
        width={402}
        height={275}
        priority={priority}
        aria-hidden="true"
        className="hidden h-8 w-auto bg-transparent object-contain dark:block"
      />
      <span className="flex flex-col leading-none">
        <span className="brand-name text-base font-extrabold tracking-wide">
          <span className="brand-name-vimal">Vimal</span>{" "}
          <span className="brand-name-tech">Tech</span>
        </span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
          AI SERVICES
        </span>
      </span>
    </Link>
  );
}
