"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Receipt,
  Rotate3d,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatINR, formatINRSigned } from "@/lib/format";
import type { Pricing } from "@/lib/pricing";
import { ColorSwatches, type PrintColor } from "@/components/forms/color-swatches";

const PartPreview = dynamic(() => import("@/components/three/part-preview"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-xs uppercase tracking-label text-ink-muted">
      Loading preview
    </div>
  ),
});

type DfmStatus = "ok" | "warn" | "info";
type DfmItem = { label: string; status: DfmStatus; detail: string };

const processInfo: Record<
  string,
  { minWall: string; minDetail: string; selfSupporting: boolean; note: string }
> = {
  sls: { minWall: "1.0 mm", minDetail: "0.5 mm", selfSupporting: true, note: "Self-supporting — ideal for complex geometry." },
  fdm: { minWall: "1.2 mm", minDetail: "0.8 mm", selfSupporting: false, note: "Economical and strong, with visible layer lines." },
  sla: { minWall: "0.6 mm", minDetail: "0.3 mm", selfSupporting: false, note: "High detail and smooth surface finish." },
  mjf: { minWall: "0.8 mm", minDetail: "0.5 mm", selfSupporting: true, note: "Consistent batches with fine features." },
};

function computeDfm(processId: string, finishId: string, quantity: number): DfmItem[] {
  const info = processInfo[processId] ?? processInfo.sls;
  const items: DfmItem[] = [
    {
      label: "Build volume",
      status: "ok",
      detail: "Part fits comfortably within the available build envelope.",
    },
    {
      label: "Minimum wall thickness",
      status: "ok",
      detail: `Keep walls at or above ${info.minWall} for reliable results.`,
    },
    {
      label: "Minimum feature size",
      status: "ok",
      detail: `This process resolves details down to about ${info.minDetail}.`,
    },
    info.selfSupporting
      ? {
          label: "Supports & overhangs",
          status: "ok",
          detail: "Self-supporting process — no support structures required.",
        }
      : {
          label: "Supports & overhangs",
          status: "warn",
          detail: "Overhangs may need supports; expect minor witness marks where removed.",
        },
    processId === "fdm"
      ? {
          label: "Warping risk",
          status: "warn",
          detail: "Large flat areas can warp — generous fillets and ribs help.",
        }
      : {
          label: "Warping risk",
          status: "ok",
          detail: "Low warping risk for this process and material.",
        },
    finishId !== "standard"
      ? {
          label: "Finishing",
          status: "info",
          detail: "Selected finish adds roughly one day of post-processing.",
        }
      : {
          label: "Finishing",
          status: "ok",
          detail: "Standard finish — the fastest path to delivery.",
        },
    quantity >= 20
      ? {
          label: "Quantity",
          status: "info",
          detail: "Eligible for batch pricing — unit cost drops at higher volumes.",
        }
      : {
          label: "Quantity",
          status: quantity < 5 ? "info" : "ok",
          detail:
            quantity < 5
              ? "Low quantity — per-unit cost is higher; consider increasing the run."
              : "Reasonable quantity for the selected process.",
        },
  ];
  return items;
}

const statusStyles: Record<DfmStatus, { icon: typeof CheckCircle2; className: string }> = {
  ok: { icon: CheckCircle2, className: "text-whatsapp-dark" },
  warn: { icon: AlertTriangle, className: "text-accent" },
  info: { icon: Info, className: "text-ink-muted" },
};

type Props = {
  file: File | null;
  processId: string;
  processName: string;
  materialName: string;
  finishId: string;
  finishName: string;
  color: PrintColor;
  onColorChange: (color: PrintColor) => void;
  quantity: number;
  rush: boolean;
  pricing: Pricing;
};

const tabs = [
  { id: "preview", label: "3D Preview", icon: Rotate3d },
  { id: "dfm", label: "DFM Analysis", icon: ShieldCheck },
  { id: "cost", label: "Cost Breakdown", icon: Receipt },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function QuoteAnalysis({
  file,
  processId,
  processName,
  materialName,
  finishId,
  finishName,
  color,
  onColorChange,
  quantity,
  rush,
  pricing,
}: Props) {
  const [tab, setTab] = useState<TabId>("dfm");
  const dfm = computeDfm(processId, finishId, quantity);
  const warnings = dfm.filter((item) => item.status === "warn").length;
  const isPreviewable = !!file && /\.(stl|obj|3mf)$/i.test(file.name);

  const costRows: { label: string; value: number; muted?: boolean; positive?: boolean }[] = [
    { label: `Material — ${materialName}`, value: pricing.material },
    { label: `Machine time — ${processName}`, value: pricing.machine },
  ];
  if (pricing.finishing > 0.5) {
    costRows.push({ label: `Finishing — ${finishName}`, value: pricing.finishing });
  }
  costRows.push({ label: "Setup (one-time)", value: pricing.setup });
  if (pricing.discount < -0.5) {
    costRows.push({
      label: `Quantity discount (${pricing.discountPct}%)`,
      value: pricing.discount,
      positive: true,
    });
  }
  if (pricing.rushSurcharge > 0.5) {
    costRows.push({ label: "Rush surcharge (25%)", value: pricing.rushSurcharge });
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-card">
      {/* Tab bar */}
      <div className="flex flex-wrap gap-1 border-b border-line p-2 sm:gap-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors sm:flex-none",
                active
                  ? "bg-ink text-background"
                  : "text-ink-secondary hover:bg-surface hover:text-ink",
              )}
            >
              <Icon className="size-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-7">
        {tab === "preview" && (
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div className="relative h-[320px] overflow-hidden rounded-2xl border border-line bg-surface sm:h-[380px]">
              <div className="absolute inset-0 bg-hairline-grid bg-[size:40px_40px] opacity-60 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
              <div className="relative h-full">
                <PartPreview file={file} color={color.hex} />
              </div>
              <span className="absolute left-4 top-4 rounded-full border border-line bg-card/80 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-label text-ink-muted backdrop-blur">
                Drag to rotate
              </span>
            </div>
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-ink">3D preview</h3>
              <p className="mt-3 text-sm leading-6 text-ink-secondary">
                {isPreviewable
                  ? "Live render of your uploaded model. Drag to rotate and scroll to zoom before you order."
                  : "Showing a sample part. Upload an STL, OBJ, or 3MF file to render your exact geometry — STEP/STP files are reviewed by our engineers."}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-3">
                {[
                  ["Process", processName],
                  ["Material", materialName],
                  ["Finish", finishName],
                  ["Quantity", String(quantity)],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl border border-line bg-surface p-3">
                    <dt className="text-[0.6rem] uppercase tracking-label text-ink-muted">{label}</dt>
                    <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 rounded-xl border border-line bg-surface p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[0.6rem] uppercase tracking-label text-ink-muted">Colour</p>
                  <p className="text-sm font-medium text-ink">{color.name}</p>
                </div>
                <ColorSwatches value={color.hex} onChange={onColorChange} className="mt-3" />
              </div>
            </div>
          </div>
        )}

        {tab === "dfm" && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-ink">
                  Design for manufacturability
                </h3>
                <p className="mt-2 text-sm text-ink-secondary">
                  Automated checks for the selected process. Final review is done by our engineers.
                </p>
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold",
                  warnings === 0
                    ? "bg-whatsapp/10 text-whatsapp-dark"
                    : "bg-accent/10 text-accent",
                )}
              >
                <ShieldCheck className="size-4" />
                {warnings === 0
                  ? "Looks manufacturable"
                  : `Manufacturable · ${warnings} thing${warnings > 1 ? "s" : ""} to note`}
              </span>
            </div>
            <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line">
              {dfm.map((item) => {
                const { icon: Icon, className } = statusStyles[item.status];
                return (
                  <li key={item.label} className="flex gap-4 bg-surface/40 px-4 py-4">
                    <Icon className={cn("mt-0.5 size-5 shrink-0", className)} />
                    <div>
                      <p className="text-sm font-medium text-ink">{item.label}</p>
                      <p className="mt-1 text-sm leading-6 text-ink-secondary">{item.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {tab === "cost" && (
          <div className="mx-auto max-w-xl">
            <h3 className="text-xl font-semibold tracking-tight text-ink">Cost breakdown</h3>
            <p className="mt-2 text-sm text-ink-secondary">
              Indicative pricing in INR. Final pricing is confirmed by our team before production.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl border border-line">
              {costRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-5 border-b border-line bg-surface/40 px-5 py-4"
                >
                  <span className="text-sm text-ink-secondary">{row.label}</span>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      row.positive ? "text-whatsapp-dark" : "text-ink",
                    )}
                  >
                    {formatINRSigned(row.value)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between gap-5 bg-card px-5 py-5">
                <span className="text-sm font-semibold text-ink">Total estimate</span>
                <span className="text-2xl font-semibold tracking-tightest text-ink">
                  {formatINR(pricing.total)}
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-line bg-surface px-5 py-4">
              <span className="text-sm text-ink-secondary">Unit price</span>
              <span className="text-sm font-semibold text-ink">
                {formatINR(pricing.unit)} <span className="text-ink-muted">/ part</span>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
