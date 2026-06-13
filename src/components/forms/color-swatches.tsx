import { cn } from "@/lib/utils";

export type PrintColor = { name: string; hex: string };

// Curated, common 3D-print finish colours.
export const PRINT_COLORS: PrintColor[] = [
  { name: "White", hex: "#ECE9E2" },
  { name: "Yellow", hex: "#E3B23C" },
  { name: "Blue", hex: "#2D5BD0" },
  { name: "Black", hex: "#26231D" },
  { name: "Red", hex: "#C0362C" },
  { name: "Green", hex: "#2E8B57" },
  { name: "Pink", hex: "#E36FA0" },
  { name: "Orange", hex: "#E8772E" },
];

export function ColorSwatches({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (color: PrintColor) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {PRINT_COLORS.map((color) => {
        const active = value.toLowerCase() === color.hex.toLowerCase();
        return (
          <button
            key={color.hex}
            type="button"
            onClick={() => onChange(color)}
            title={color.name}
            aria-label={color.name}
            aria-pressed={active}
            className={cn(
              "size-7 rounded-full border transition-transform hover:scale-110",
              active
                ? "border-transparent ring-2 ring-ink ring-offset-2 ring-offset-card"
                : "border-ink/15",
            )}
            style={{ backgroundColor: color.hex }}
          />
        );
      })}
    </div>
  );
}
