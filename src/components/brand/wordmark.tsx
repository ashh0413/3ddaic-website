import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type WordmarkProps = {
  href?: string;
  compact?: boolean;
  className?: string;
};

export function Wordmark({ href = "/", compact = false, className }: WordmarkProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5", className)}
      aria-label="3D DAIC home"
    >
      {/* JPG ships on a black background; `lighten` blend drops that box on the dark theme. */}
      <Image
        src="/logo.jpg"
        alt="3D DAIC logo"
        width={40}
        height={40}
        priority
        className="size-9 w-auto object-contain [mix-blend-mode:lighten]"
      />
      {!compact && (
        <span className="text-sm font-semibold tracking-[0.2em] text-ink">3D DAIC</span>
      )}
    </Link>
  );
}
