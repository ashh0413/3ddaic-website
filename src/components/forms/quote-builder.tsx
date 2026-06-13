"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileBox,
  FileUp,
  Lock,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { WhatsAppGlyph } from "@/components/brand/whatsapp-glyph";
import { QuoteAnalysis } from "@/components/forms/quote-analysis";
import { ColorSwatches, PRINT_COLORS, type PrintColor } from "@/components/forms/color-swatches";
import type { PreviewInfo } from "@/components/three/part-preview";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/format";
import { computePricing } from "@/lib/pricing";
import { buildQuoteMessage, openWhatsApp } from "@/lib/whatsapp";

const PartPreview = dynamic(() => import("@/components/three/part-preview"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-xs uppercase tracking-label text-ink-muted">
      Loading preview
    </div>
  ),
});

// Per-unit base rates in INR (₹). Owner can tune these freely.
const processes = [
  { id: "fdm", name: "FDM", detail: "Fast functional prototypes", rate: 1400 },
];

const materialOptions = [
  { id: "pla", name: "PLA", process: ["fdm"], factor: 1 },
  { id: "abs", name: "ABS", process: ["fdm"], factor: 1.1 },
  { id: "petg", name: "PETG", process: ["fdm"], factor: 1.15 },
  { id: "asa", name: "ASA", process: ["fdm"], factor: 1.2 },
  { id: "tpu", name: "TPU", process: ["fdm"], factor: 1.25 },
];

const finishes = [
  { id: "standard", name: "Standard", factor: 1 },
  { id: "painted", name: "Painted", factor: 1.35 },
];

// One-time setup fee per process (INR).
const setupFees: Record<string, number> = { fdm: 900 };

export function QuoteBuilder() {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [previewInfo, setPreviewInfo] = useState<PreviewInfo | null>(null);
  const [process, setProcess] = useState("fdm");
  const [material, setMaterial] = useState("pla");
  const [finish, setFinish] = useState("standard");
  const [color, setColor] = useState<PrintColor>(PRINT_COLORS[0]);
  const [quantity, setQuantity] = useState(12);
  const [rush, setRush] = useState(false);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const availableMaterials = materialOptions.filter((item) => item.process.includes(process));
  const chosenProcess = processes.find((item) => item.id === process) ?? processes[0];
  const chosenMaterial =
    materialOptions.find((item) => item.id === material && item.process.includes(process)) ??
    availableMaterials[0];
  const chosenFinish = finishes.find((item) => item.id === finish) ?? finishes[0];

  const pricing = useMemo(
    () =>
      computePricing({
        rate: chosenProcess.rate,
        materialFactor: chosenMaterial.factor,
        finishFactor: chosenFinish.factor,
        quantity,
        rush,
        setup: setupFees[chosenProcess.id] ?? 1000,
      }),
    [chosenFinish.factor, chosenMaterial.factor, chosenProcess.id, chosenProcess.rate, quantity, rush],
  );
  const estimate = pricing.total;

  const fileSizeLabel = file
    ? file.size > 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(1)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`
    : "";
  const dimsLabel = previewInfo?.dims
    ? `${previewInfo.dims.map((d) => Math.round(d)).join(" × ")} (bounding box)`
    : "";
  const fileMeta = [previewInfo?.format, fileSizeLabel, dimsLabel].filter(Boolean).join("  ·  ");

  const leadTime = rush ? "2 business days" : "4 business days";
  const resolvedFile = fileName || "drive-housing-rev-c.step";

  function chooseProcess(id: string) {
    setProcess(id);
    const nextMaterials = materialOptions.filter((item) => item.process.includes(id));
    if (!nextMaterials.some((item) => item.id === material)) setMaterial(nextMaterials[0].id);
  }

  function sendToWhatsApp() {
    openWhatsApp(
      buildQuoteMessage({
        file: resolvedFile,
        process: chosenProcess.name,
        material: chosenMaterial.name,
        finish: chosenFinish.name,
        color: color.name,
        quantity,
        leadTime,
        estimate: formatINR(estimate),
        notes,
      }),
    );
  }

  function placeOrder() {
    sendToWhatsApp();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-card p-8 text-center shadow-card sm:p-14">
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-whatsapp/10 text-whatsapp-dark">
          <CheckCircle2 className="size-7" />
        </div>
        <p className="mt-7 text-[0.65rem] font-semibold uppercase tracking-label text-accent">
          Order sent to 3D DAIC
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tightest sm:text-4xl">
          We&apos;ve opened WhatsApp with your order.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-ink-secondary">
          Send the pre-filled message to confirm your order. The owner will review your file,
          confirm final pricing and availability, and reply on WhatsApp.
        </p>
        <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-3 rounded-2xl border border-line bg-surface p-4 text-left">
          <div>
            <p className="text-[0.62rem] uppercase tracking-label text-ink-muted">Estimate</p>
            <p className="mt-2 text-xl font-semibold">{formatINR(estimate)}</p>
          </div>
          <div>
            <p className="text-[0.62rem] uppercase tracking-label text-ink-muted">Lead time</p>
            <p className="mt-2 text-xl font-semibold">{rush ? "2 days" : "4 days"}</p>
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={sendToWhatsApp}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
          >
            <WhatsAppGlyph className="size-4" />
            Reopen WhatsApp
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
            }}
            className="inline-flex h-12 items-center justify-center rounded-full border border-line px-6 text-sm font-semibold text-ink transition-colors hover:bg-surface"
          >
            Quote another part
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <div className="rounded-3xl border border-line bg-card p-5 shadow-card sm:p-8">
        <div className="mb-9 grid grid-cols-3 gap-2">
          {["Upload", "Configure", "Review"].map((label, index) => {
            const number = index + 1;
            return (
              <div key={label} className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full border text-xs font-semibold",
                    step >= number
                      ? "border-accent bg-accent text-background"
                      : "border-line text-ink-muted",
                  )}
                >
                  {step > number ? <Check className="size-4" /> : number}
                </span>
                <span
                  className={cn(
                    "hidden text-xs font-medium sm:block",
                    step >= number ? "text-ink" : "text-ink-muted",
                  )}
                >
                  {label}
                </span>
                {number < 3 && <span className="h-px flex-1 bg-line" />}
              </div>
            );
          })}
        </div>

        {step === 1 && (
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
              Step 01
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">Upload your 3D model</h2>
            <p className="mt-2 text-sm leading-6 text-ink-secondary">
              STEP gives us the best geometry data. STL and 3MF are also supported.
            </p>
            <input
              ref={fileRef}
              type="file"
              accept=".step,.stp,.stl,.3mf,.obj"
              className="hidden"
              onChange={(event) => {
                const selected = event.target.files?.[0] ?? null;
                setFile(selected);
                setFileName(selected?.name ?? "");
              }}
            />
            {!fileName ? (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-8 grid min-h-[300px] w-full place-items-center rounded-2xl border border-dashed border-ink/15 bg-ink/[0.015] p-8 text-center transition-colors hover:border-accent/50 hover:bg-accent/[0.04]"
              >
                <span>
                  <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-line bg-surface text-accent">
                    <FileUp className="size-6" />
                  </span>
                  <span className="mt-5 block text-base font-medium text-ink">
                    Drop your CAD file here
                  </span>
                  <span className="mt-2 block text-sm text-ink-secondary">
                    or click to browse up to 250 MB
                  </span>
                  <span className="mt-4 block text-xs text-ink-muted">
                    STEP, STP, STL, 3MF, OBJ
                  </span>
                </span>
              </button>
            ) : (
              <div className="mt-8 space-y-4">
                <div className="relative h-[320px] overflow-hidden rounded-2xl border border-accent/25 bg-surface sm:h-[380px]">
                  <div className="absolute inset-0 bg-hairline-grid bg-[size:40px_40px] opacity-60 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
                  <div className="relative h-full">
                    <PartPreview file={file} color={color.hex} onInfo={setPreviewInfo} />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full border border-line bg-card/80 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-label text-ink-muted backdrop-blur">
                    Live preview
                  </span>
                  <span className="absolute right-4 top-4 rounded-full border border-line bg-card/80 px-3 py-1 text-[0.62rem] font-medium text-ink-muted backdrop-blur">
                    {previewInfo && !previewInfo.previewable
                      ? `${previewInfo.format} preview on request`
                      : "Drag to rotate · scroll to zoom"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-card p-4">
                  <div>
                    <p className="text-xs font-medium text-ink">Preview colour</p>
                    <p className="mt-0.5 text-[0.7rem] text-ink-muted">{color.name}</p>
                  </div>
                  <ColorSwatches value={color.hex} onChange={setColor} />
                </div>
                <div className="flex items-center gap-5 rounded-2xl border border-line bg-card p-4">
                  <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent text-background">
                    <FileBox className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">{fileName}</p>
                    <p className="mt-1 truncate text-xs text-ink-muted">
                      {fileMeta || "Analyzing geometry…"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      setFileName("");
                      setPreviewInfo(null);
                    }}
                    className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-ink-muted hover:text-ink"
                    aria-label="Remove file"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
              Step 02
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">Configure your part</h2>
            <div className="mt-8">
              <p className="text-xs font-medium text-ink-secondary">Manufacturing process</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {processes.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => chooseProcess(item.id)}
                    className={cn(
                      "rounded-xl border p-4 text-left transition-colors",
                      process === item.id
                        ? "border-accent/50 bg-accent/[0.07]"
                        : "border-line bg-surface hover:border-ink/20",
                    )}
                  >
                    <span className="block text-sm font-semibold text-ink">{item.name}</span>
                    <span className="mt-1 block text-xs text-ink-muted">{item.detail}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-medium text-ink-secondary">
                Material
                <select
                  value={chosenMaterial.id}
                  onChange={(event) => setMaterial(event.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-line bg-surface px-4 text-sm text-ink outline-none focus:border-accent/50"
                >
                  {availableMaterials.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-medium text-ink-secondary">
                Finish
                <select
                  value={finish}
                  onChange={(event) => setFinish(event.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-line bg-surface px-4 text-sm text-ink outline-none focus:border-accent/50"
                >
                  {finishes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-xs font-medium text-ink-secondary">
                Quantity
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={quantity}
                  onChange={(event) => setQuantity(Math.max(1, Number(event.target.value)))}
                  className="mt-2 h-12 w-full rounded-xl border border-line bg-surface px-4 text-sm text-ink outline-none focus:border-accent/50"
                />
              </label>
              <button
                type="button"
                onClick={() => setRush((value) => !value)}
                className={cn(
                  "mt-auto flex h-12 items-center justify-between rounded-xl border px-4 text-left text-sm transition-colors",
                  rush
                    ? "border-accent/50 bg-accent/[0.07] text-ink"
                    : "border-line bg-surface text-ink-secondary",
                )}
              >
                Rush production
                <span
                  className={cn(
                    "relative h-6 w-11 rounded-full transition-colors",
                    rush ? "bg-accent" : "bg-ink/15",
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-1 size-4 rounded-full bg-white transition-transform",
                      rush ? "translate-x-6" : "translate-x-1",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-label text-accent">
              Step 03
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">Review your order</h2>
            <div className="mt-8 overflow-hidden rounded-2xl border border-line">
              {[
                ["File", resolvedFile],
                ["Process", chosenProcess.name],
                ["Material", chosenMaterial.name],
                ["Finish", chosenFinish.name],
                ["Colour", color.name],
                ["Quantity", String(quantity)],
                ["Lead time", leadTime],
                ["Estimated total", formatINR(estimate)],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-5 border-b border-line px-5 py-4 last:border-b-0"
                >
                  <span className="text-sm text-ink-muted">{label}</span>
                  <span className="text-right text-sm font-medium text-ink">{value}</span>
                </div>
              ))}
            </div>
            <label className="mt-6 block text-xs font-medium text-ink-secondary">
              Project notes
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                className="mt-2 min-h-28 w-full resize-y rounded-xl border border-line bg-surface p-4 text-sm text-ink outline-none placeholder:text-ink-muted focus:border-accent/50"
                placeholder="Critical dimensions, application, color, or inspection requirements..."
              />
            </label>
            <p className="mt-4 text-xs leading-5 text-ink-muted">
              Pressing “Order on WhatsApp” opens a chat with a pre-filled summary of this
              configuration. Final pricing is confirmed by our team before production.
            </p>
          </div>
        )}

        <div className="mt-9 flex items-center justify-between border-t border-line pt-6">
          <button
            type="button"
            onClick={() => setStep((value) => Math.max(1, value - 1))}
            disabled={step === 1}
            className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink-secondary disabled:invisible"
          >
            <ArrowLeft className="size-4" />
            Back
          </button>
          {step < 3 ? (
            <button
              type="button"
              disabled={step === 1 && !fileName}
              onClick={() => setStep((value) => Math.min(3, value + 1))}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-background transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-35"
            >
              Continue
              <ArrowRight className="size-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={placeOrder}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
            >
              <WhatsAppGlyph className="size-4" />
              Order on WhatsApp
            </button>
          )}
        </div>
      </div>

      <aside className="h-fit rounded-3xl border border-line bg-surface p-6 shadow-card lg:sticky lg:top-28">
        <p className="text-[0.65rem] font-semibold uppercase tracking-label text-ink-muted">
          Live estimate
        </p>
        <p className="mt-4 text-4xl font-semibold tracking-tightest text-ink">
          {formatINR(estimate)}
        </p>
        <p className="mt-2 text-xs text-ink-muted">Indicative price · excludes tax and shipping</p>
        <div className="mt-7 space-y-4 border-t border-line pt-6">
          <div className="flex justify-between text-sm">
            <span className="text-ink-secondary">Unit price</span>
            <span className="font-medium text-ink">{formatINR(pricing.unit)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink-secondary">Quantity</span>
            <span className="font-medium text-ink">{quantity}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-ink-secondary">Lead time</span>
            <span className="font-medium text-ink">{rush ? "2 days" : "4 days"}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={sendToWhatsApp}
          className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
        >
          <WhatsAppGlyph className="size-4" />
          Order on WhatsApp
        </button>
        <div className="mt-5 space-y-3 rounded-2xl border border-line bg-card p-4">
          <div className="flex items-center gap-3 text-xs text-ink-secondary">
            <ShieldCheck className="size-4 text-accent" />
            Engineer-reviewed geometry
          </div>
          <div className="flex items-center gap-3 text-xs text-ink-secondary">
            <Lock className="size-4 text-accent" />
            Your CAD files stay private
          </div>
        </div>
      </aside>
    </div>

      <QuoteAnalysis
        file={file}
        processId={chosenProcess.id}
        processName={chosenProcess.name}
        materialName={chosenMaterial.name}
        finishId={finish}
        finishName={chosenFinish.name}
        color={color}
        onColorChange={setColor}
        quantity={quantity}
        rush={rush}
        pricing={pricing}
      />
    </div>
  );
}
