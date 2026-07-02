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
  availableColors,
  onUnavailableClick,
}: {
  value: string;
  onChange: (color: PrintColor) => void;
  className?: string;
  /** If provided, only these colors are selectable; others show as locked. */
  availableColors?: PrintColor[];
  /** Called when user clicks a locked color swatch. */
  onUnavailableClick?: (color: PrintColor) => void;
}) {
  const active = availableColors?.find((c) => c.hex.toLowerCase() === value.toLowerCase());
  const displayColor = active ?? { name: value, hex: value };

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {PRINT_COLORS.map((color) => {
        const isAvailable = !availableColors || availableColors.some((c) => c.hex === color.hex);
        const isActive = value.toLowerCase() === color.hex.toLowerCase();
        return (
          <button
            key={color.hex}
            type="button"
            onClick={() => (isAvailable ? onChange(color) : onUnavailableClick?.(color))}
            title={isAvailable ? color.name : `${color.name} — unavailable for this material`}
            aria-label={isAvailable ? color.name : `${color.name} (unavailable)`}
            aria-pressed={isActive}
            className={cn(
              "size-7 rounded-full border transition-transform",
              isAvailable
                ? "border-ink/15 hover:scale-110"
                : "cursor-not-allowed opacity-30",
              isActive
                ? "ring-2 ring-ink ring-offset-2 ring-offset-card"
                : "",
            )}
            style={{ backgroundColor: color.hex }}
          />
        );
      })}
    </div>
  );
}
