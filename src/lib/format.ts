/** Format a number as Indian Rupees, e.g. 61460 -> "₹61,460". */
export const formatINR = (value: number) =>
  `₹${Math.round(value).toLocaleString("en-IN")}`;

/** Like formatINR but keeps a leading minus for negative values (discounts). */
export const formatINRSigned = (value: number) =>
  `${value < 0 ? "−" : ""}₹${Math.round(Math.abs(value)).toLocaleString("en-IN")}`;
