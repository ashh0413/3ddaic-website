// Transparent, itemised pricing model (all values in INR) shared by the live
// estimate and the cost-breakdown panel so the numbers always agree.

export type Pricing = {
  material: number;
  machine: number;
  finishing: number;
  setup: number;
  discount: number; // negative or 0
  rushSurcharge: number;
  total: number;
  unit: number;
  discountPct: number; // 0, 10, 18, 28...
};

export type PricingInput = {
  rate: number; // per-unit base process rate (INR)
  materialFactor: number;
  finishFactor: number;
  quantity: number;
  rush: boolean;
  setup: number; // one-time setup fee for the process
};

export function computePricing({
  rate,
  materialFactor,
  finishFactor,
  quantity,
  rush,
  setup,
}: PricingInput): Pricing {
  const volumeFactor = 1.42;
  const baseUnit = rate * materialFactor * volumeFactor;

  const material = baseUnit * 0.45 * quantity;
  const machine = baseUnit * 0.55 * quantity;
  const finishing = baseUnit * (finishFactor - 1) * quantity;

  const keep = quantity >= 50 ? 0.72 : quantity >= 20 ? 0.82 : quantity >= 10 ? 0.9 : 1;
  const partsSubtotal = material + machine + finishing;
  const discount = -(partsSubtotal * (1 - keep));

  const beforeRush = partsSubtotal + discount + setup;
  const rushSurcharge = rush ? beforeRush * 0.25 : 0;
  const total = Math.round(beforeRush + rushSurcharge);
  const unit = Math.ceil(total / Math.max(1, quantity));

  return {
    material,
    machine,
    finishing,
    setup,
    discount,
    rushSurcharge,
    total,
    unit,
    discountPct: Math.round((1 - keep) * 100),
  };
}
