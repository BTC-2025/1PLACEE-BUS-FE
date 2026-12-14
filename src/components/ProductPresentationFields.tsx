"use client";

import { isSupportedProductVideo } from "@/lib/productVideo";
import { useState, type Dispatch, type SetStateAction } from "react";

const technicalTemplates = {
  Audio: [
    ["Audio", "Form factor", "Open-ear, in-ear, or over-ear"],
    ["Audio", "Driver size", "e.g. 12 mm"],
    ["Audio", "Noise control", "e.g. Active noise cancellation"],
    ["Connectivity", "Bluetooth version", "e.g. 5.4"],
    ["Connectivity", "Wireless range", "e.g. 10 m"],
    ["Battery", "Playback time", "e.g. 8 hours per charge"],
    ["Battery", "Charging interface", "e.g. USB-C"],
    ["Controls", "Control method", "e.g. Touch and companion app"],
    ["Design", "Water resistance", "e.g. IPX4, if tested"],
  ],
  Furniture: [
    ["Design", "Material", "e.g. Powder-coated steel"],
    ["Design", "Finish", "e.g. Matte black"],
    ["Performance", "Load capacity", "e.g. 80 kg"],
    ["Measurements", "Adjustment range", "e.g. 72 to 120 cm"],
    ["General", "Assembly", "e.g. Assembly required"],
  ],
  General: [
    ["Design", "Material", "Product material"],
    ["Design", "Colour", "Main product colour"],
    ["General", "Pack size", "e.g. Pack of 2"],
  ],
} as const;

type TechnicalTemplate = keyof typeof technicalTemplates;
export function suggestTechnicalTemplate(category: string): TechnicalTemplate {
  if (/audio|earbud|headphone|headset|speaker|earphone/i.test(category)) return "Audio";
  if (/furniture|desk|table|chair|cabinet/i.test(category)) return "Furniture";
  return "General";
}

const technicalGroups = ["General", "Audio", "Connectivity", "Battery", "Controls", "Design", "Performance", "Measurements"];


export type ProductPresentation = {
  buyerSummary: string;
  questions: Array<{ question: string; answer: string }>;
  warranty: string;
  manufacturer: string;
  origin: string;
  care: string;
  compatibility: string;
  videoUrl: string;
  boxContents: string;
  specifications: Array<{ group: string; label: string; value: string }>;
  features: Array<{ title: string; description: string; imageSlot: string }>;
};

type Props = {
  value: ProductPresentation;
  category: string;
  onChange: Dispatch<SetStateAction<ProductPresentation>>;
  images: Array<{ key: string; label: string }>;
};

const input = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900";

export function ProductPresentationFields({ value, category, onChange, images }: Props) {
  const videoInvalid = Boolean(value.videoUrl.trim()) && !isSupportedProductVideo(value.videoUrl);
  const [template, setTemplate] = useState<TechnicalTemplate | null>(null);
  const activeTemplate = template ?? suggestTechnicalTemplate(category);
  const templateRows = technicalTemplates[activeTemplate];
  const customRows = value.specifications.map((row, index) => ({ ...row, index })).filter((row) =>
    !templateRows.some(([group, label]) => group === row.group && label === row.label)
  );
  function updateTemplateField(group: string, label: string, text: string) {
    onChange((current) => {
      const found = current.specifications.findIndex((row) => row.group === group && row.label === label);
      const specifications = found >= 0
        ? current.specifications.map((row, index) => index === found ? { ...row, value: text } : row)
        : [...current.specifications, { group, label, value: text }];
      return { ...current, specifications: specifications.filter((row) => row.label !== label || row.group !== group || row.value.trim()) };
    });
  }
  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <div>
        <h3 className="font-bold text-slate-900">Product page content</h3>
        <p className="mt-1 text-sm text-slate-600">Add the details buyers need to compare and understand this product.</p>
      </div>
      <label className="grid gap-1.5 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-bold">
        Short buyer summary
        <textarea className={input} rows={2} maxLength={220} value={value.buyerSummary}
          placeholder="Describe the product's main use or benefit in one or two sentences."
          onChange={(event) => onChange((current) => ({ ...current, buyerSummary: event.target.value }))} />
        <span className="text-xs font-normal text-slate-600">Shown below the product title. {value.buyerSummary.length}/220</span>
      </label>
      <div className="grid gap-4 sm:grid-cols-3">
        {([
          ["manufacturer", "Manufacturer", "Company or manufacturer name", 120],
          ["origin", "Country of origin", "Country where the product was made", 80],
          ["care", "Care and usage", "Cleaning, storage, or use instructions", 350],
        ] as const).map(([key, label, placeholder, maxLength]) => (
          <label key={key} className="grid content-start gap-1.5 text-sm font-semibold">
            {label} <span className="text-xs font-normal text-slate-500">Optional</span>
            <input value={value[key]} placeholder={placeholder} maxLength={maxLength} className={input}
              onChange={(event) => onChange((current) => ({ ...current, [key]: event.target.value }))} />
          </label>
        ))}
      </div>
      <fieldset className="space-y-4 rounded-2xl border border-[#c5ddda] bg-[#ecf5f3] p-4">
        <legend className="px-2 text-sm font-bold text-[#164b50]">Category specification template</legend>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p className="max-w-md text-sm leading-6 text-slate-700">Fill the specifications you know. Blank fields are omitted from the buyer page.</p>
          <label className="grid gap-1 text-xs font-bold text-[#164b50]">Template
            <select className={input} value={activeTemplate} onChange={(event) => setTemplate(event.target.value as TechnicalTemplate)}>
              {Object.keys(technicalTemplates).map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {templateRows.map(([group, label, placeholder]) => (
            <label key={label} className="grid gap-1 text-sm font-semibold">
              {label}
              <input className={input} placeholder={placeholder} maxLength={140}
                value={value.specifications.find((row) => row.group === group && row.label === label)?.value ?? ""}
                onChange={(event) => updateTemplateField(group, label, event.target.value)} />
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-sm font-semibold">What's in the box
          <textarea className={input} rows={3} maxLength={350} value={value.boxContents} placeholder="List the included items"
            onChange={(e) => onChange((current) => ({ ...current, boxContents: e.target.value }))} />
        </label>
        <label className="space-y-1 text-sm font-semibold">Warranty
          <textarea className={input} rows={3} maxLength={350} value={value.warranty} placeholder="Duration and coverage, if applicable"
            onChange={(e) => onChange((current) => ({ ...current, warranty: e.target.value }))} />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-sm font-semibold">Compatible devices or systems
          <textarea className={input} rows={2} maxLength={350} value={value.compatibility} placeholder="List supported devices or requirements"
            onChange={(e) => onChange((current) => ({ ...current, compatibility: e.target.value }))} />
        </label>
        <label className="space-y-1 text-sm font-semibold">Product video URL (optional)
          <input type="url" className={input} maxLength={1000} aria-invalid={videoInvalid} aria-describedby="product-video-help" value={value.videoUrl} placeholder="https://.../product.mp4"
            onChange={(e) => onChange((current) => ({ ...current, videoUrl: e.target.value }))} />
          <span id="product-video-help" className={"block text-xs font-normal " + (videoInvalid ? "text-rose-700" : "text-slate-600")}>
            {videoInvalid ? "Enter a direct HTTPS .mp4 or .webm file link, or leave this field empty." : "Use a direct HTTPS .mp4 or .webm file link. Leave empty to publish without a video."}
          </span>
        </label>
      </div>
      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-bold">Additional specifications</legend>
        {customRows.map((spec) => (
          <div key={spec.index} className="grid items-center gap-2 sm:grid-cols-[0.9fr_1fr_1fr_auto]">
            <select aria-label={"Specification group " + (spec.index + 1)} className={input} value={spec.group}
              onChange={(e) => onChange((current) => ({ ...current, specifications: current.specifications.map((row, i) => i === spec.index ? { ...row, group: e.target.value } : row) }))}>
              {technicalGroups.map((group) => <option key={group}>{group}</option>)}
            </select>
            <input aria-label={"Specification name " + (spec.index + 1)} placeholder="e.g. Capacity" maxLength={60} className={input} value={spec.label}
              onChange={(e) => onChange((current) => ({ ...current, specifications: current.specifications.map((row, i) => i === spec.index ? { ...row, label: e.target.value } : row) }))} />
            <input aria-label={"Specification value " + (spec.index + 1)} placeholder="e.g. 20,000 mAh" maxLength={140} className={input} value={spec.value}
              onChange={(e) => onChange((current) => ({ ...current, specifications: current.specifications.map((row, i) => i === spec.index ? { ...row, value: e.target.value } : row) }))} />
            <button type="button" className="text-xs font-semibold text-rose-800" onClick={() => onChange((current) => ({ ...current, specifications: current.specifications.filter((_, i) => i !== spec.index) }))}>Remove</button>
          </div>
        ))}
        <button type="button" disabled={customRows.length >= 8} className="text-sm font-bold text-teal-800 disabled:opacity-40"
          onClick={() => onChange((current) => ({ ...current, specifications: [...current.specifications, { group: "General", label: "", value: "" }] }))}>Add specification</button>
      </fieldset>
      <fieldset className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
        <legend className="px-2 text-sm font-bold">Buyer questions</legend>
        <p className="text-sm text-slate-600">Answer common questions about setup, compatibility, or usage.</p>
        {value.questions.map((entry, index) => (
          <div key={index} className="grid gap-2 rounded-xl bg-slate-50 p-3">
            <input className={input} maxLength={100} aria-label={"Question " + (index + 1)} placeholder="What will a buyer want to know?" value={entry.question}
              onChange={(event) => onChange((current) => ({ ...current, questions: current.questions.map((row, i) => i === index ? { ...row, question: event.target.value } : row) }))} />
            <textarea className={input} maxLength={280} aria-label={"Answer " + (index + 1)} placeholder="Write a specific answer" value={entry.answer}
              onChange={(event) => onChange((current) => ({ ...current, questions: current.questions.map((row, i) => i === index ? { ...row, answer: event.target.value } : row) }))} />
            <button type="button" className="justify-self-start text-xs font-semibold text-rose-800"
              onClick={() => onChange((current) => ({ ...current, questions: current.questions.filter((_, i) => i !== index) }))}>Remove question</button>
          </div>
        ))}
        <button type="button" disabled={value.questions.length >= 4} className="text-sm font-bold text-teal-800 disabled:opacity-40"
          onClick={() => onChange((current) => ({ ...current, questions: [...current.questions, { question: "", answer: "" }] }))}>Add buyer question</button>
      </fieldset>
      <fieldset className="space-y-3">
        <legend className="mb-2 text-sm font-bold">Feature panels</legend>
        {value.features.map((feature, index) => (
          <div key={index} className="space-y-2 rounded-xl border border-slate-200 bg-white p-3">
            <input aria-label={"Feature title " + (index + 1)} placeholder="Feature title" maxLength={80} className={input} value={feature.title}
              onChange={(e) => onChange((current) => ({ ...current, features: current.features.map((row, i) => i === index ? { ...row, title: e.target.value } : row) }))} />
            <textarea aria-label={"Feature description " + (index + 1)} placeholder="Explain how this feature helps the buyer" maxLength={350} className={input} value={feature.description}
              onChange={(e) => onChange((current) => ({ ...current, features: current.features.map((row, i) => i === index ? { ...row, description: e.target.value } : row) }))} />
            <div className="flex flex-wrap items-center gap-3">
              <select aria-label={"Feature image " + (index + 1)} className={input + " sm:w-auto"} value={feature.imageSlot}
                onChange={(e) => onChange((current) => ({ ...current, features: current.features.map((row, i) => i === index ? { ...row, imageSlot: e.target.value } : row) }))}>
                <option value="">Text only</option>
                {images.map((image) => <option key={image.key} value={image.key}>{image.label}</option>)}
              </select>
              <button type="button" className="text-xs font-semibold text-rose-800" onClick={() => onChange((current) => ({ ...current, features: current.features.filter((_, i) => i !== index) }))}>Remove feature</button>
            </div>
          </div>
        ))}
        <button type="button" disabled={value.features.length >= 3} className="text-sm font-bold text-teal-800 disabled:opacity-40"
          onClick={() => onChange((current) => ({ ...current, features: [...current.features, { title: "", description: "", imageSlot: "" }] }))}>Add feature panel</button>
      </fieldset>
    </section>
  );
}
