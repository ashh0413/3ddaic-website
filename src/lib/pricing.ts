// Transparent, itemised pricing model (all values in INR) shared by the live
// estimate and the cost-breakdown panel so the numbers always agree.

export type Pricing = {
  material: number;
  machine: number;
  finishing: number;
  setup: number;
  discount: number; // negative or 0
  sizeFactor: number;
  total: number;
  unit: number;
  discountPct: number; // 0, 10, 18, 28...
  /** Estimated print time in minutes (null if no file uploaded) */
  printTime: number | null;
  /** Weight in grams (null if not computed from geometry) */
  weight: number | null;
  /** Filament used in metres (estimated from weight) */
  filament: number | null;
};

export type PricingInput = {
  rate: number; // per-gram rate for the material (INR/gram)
  materialFactor: number;
  finishFactor: number;
  sizeFactor: number; // multiplier driven by part size (1.0 default)
  quantity: number;
  setup: number; // one-time setup fee for the process
  weight: number | null; // weight in grams from geometry (null = use size estimation)
};

/** Per-gram rates per material (INR/gram). */
export const MATERIAL_RATES: Record<string, number> = {
  pla: 8,
  abs: 10,
  petg: 12,
  tpu: 12,
  asa: 14,
};

/** Helper: derive a sizeFactor from a bounding box in mm.
 *  Returns 1.0 (small) if no dimensions supplied. */
export function sizeFactorFromDims(dims: [number, number, number] | null): number {
  if (!dims) return 1;
  const [x, y, z] = dims;
  if (!x || !y || !z) return 1;
  // Volume in cm³. Small ≈ <50 cm³ (1.0), Medium ≈ 50-250 (1.5), Large >250 (2.0).
  const cm3 = (x * y * z) / 1000;
  if (cm3 <= 50) return 1;
  if (cm3 <= 250) return 1.5;
  return 2;
}

export function computePricing({
  rate,
  materialFactor,
  finishFactor,
  sizeFactor,
  quantity,
  setup,
  weight,
}: PricingInput): Pricing {
  // Use uploaded weight if available, otherwise fall back to rough size estimate
  const effectiveWeight = weight ?? (5 * sizeFactor); // fallback: ~5g per part × size factor

  // Material cost = weight (g) × per-gram rate (₹/g per material)
  // This is the raw filament cost
  const material = effectiveWeight * rate * quantity;

  // Machine/print cost: covers electricity, machine wear, operator time
  // Rough model: ~₹4/g for print time + operator overhead
  const MACHINE_COST_PER_GRAM = 4;
  const machine = effectiveWeight * MACHINE_COST_PER_GRAM * quantity;

  // Finishing cost: painted finish is negotiated separately (handled via WhatsApp)
  // This is only for future special finishes (factor > 1)
  const finishing = finishFactor > 1 ? effectiveWeight * 0.3 * (finishFactor - 1) * quantity : 0;

  // Quantity discounts
  const keep = quantity >= 50 ? 0.72 : quantity >= 20 ? 0.82 : quantity >= 10 ? 0.9 : 1;
  const partsSubtotal = material + machine + finishing;
  const discount = -(partsSubtotal * (1 - keep));

  const total = Math.round(partsSubtotal + discount + setup);
  const unit = Math.ceil(total / Math.max(1, quantity));

  // Estimate print time: roughly 1g of filament ≈ 5 minutes on FDM
  const printTime = Math.round(effectiveWeight * 5);

  // Filament in metres (1.75mm PLA filament: ~3.57g per metre)
  const filament = +(effectiveWeight / 3.57).toFixed(1);

  return {
    material,
    machine,
    finishing,
    setup,
    discount,
    sizeFactor,
    total,
    unit,
    discountPct: Math.round((1 - keep) * 100),
    printTime,
    weight: effectiveWeight,
    filament,
  };
}