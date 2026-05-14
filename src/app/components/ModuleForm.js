"use client";

import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// ── Schema ────────────────────────────────────────────────────────────────────
const schema = z.object({
  number:  z.string().min(1, "Required"),
  ui:      z.coerce.number().int().min(0, "Min 0"),
  ao:      z.coerce.number().int().min(0, "Min 0"),
  do:      z.coerce.number().int().min(0, "Min 0"),
  hsnCode: z.string().min(1, "Required"),
  coo:     z.string().min(1, "Required"),
  price:   z.coerce.number().min(0, "Min 0"),
});

const DEFAULTS = { number: "", ui: 0, ao: 0, do: 0, hsnCode: "", coo: "", price: 0 };

// ── Reusable field primitives ─────────────────────────────────────────────────
function Label({ children }) {
  return (
    <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-1.5">
      {children}
    </label>
  );
}

function FieldInput({ type = "text", placeholder, error, min, ...rest }) {
  return (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        min={min}
        className={`w-full rounded-lg border px-3 py-2.5 text-sm bg-slate-900 text-slate-100
          placeholder:text-slate-600 transition-colors outline-none
          focus:ring-2 focus:ring-indigo-500 focus:border-transparent
          ${error ? "border-rose-500" : "border-slate-700 hover:border-slate-500"}`}
        {...rest}
      />
      {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
    </div>
  );
}

// ── Field layout config ───────────────────────────────────────────────────────
const FIELDS = [
  { name: "number",  label: "Module Number",     placeholder: "e.g. MOD-01",    type: "text",   span: 2 },
  { name: "ui",      label: "UI",                placeholder: "0",               type: "number", span: 1 },
  { name: "ao",      label: "AO",                placeholder: "0",               type: "number", span: 1 },
  { name: "do",      label: "DO",                placeholder: "0",               type: "number", span: 1 },
  { name: "hsnCode", label: "HSN Code",          placeholder: "e.g. 85371000",  type: "text",   span: 1 },
  { name: "coo",     label: "Country of Origin", placeholder: "e.g. India",     type: "text",   span: 1 },
  { name: "price",   label: "Price (₹)",         placeholder: "0.00",           type: "number", span: 1 },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function ModuleForm({ onSubmit, editingModule, onCancel }) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: DEFAULTS });

  // Live size calculation
  const [ui, ao, doVal] = useWatch({ control, name: ["ui", "ao", "do"], defaultValue: [0, 0, 0] });
  const size = (Number(ui) || 0) + (Number(ao) || 0) + (Number(doVal) || 0);

  // Populate on edit
  useEffect(() => {
    reset(editingModule
      ? { number: editingModule.number ?? "", ui: editingModule.ui ?? 0, ao: editingModule.ao ?? 0,
          do: editingModule.do ?? 0, hsnCode: editingModule.hsnCode ?? "", coo: editingModule.coo ?? "",
          price: editingModule.price ?? 0 }
      : DEFAULTS
    );
  }, [editingModule, reset]);

  const onValid = (values) => {
    onSubmit({
      ...values,
      name: values.number,
      size: Number(values.ui) + Number(values.ao) + Number(values.do),
    });
    reset(DEFAULTS);
  };

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/60 backdrop-blur-sm shadow-xl">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-700">
        <div className="h-2 w-2 rounded-full bg-indigo-400" />
        <h2 className="text-sm font-semibold text-slate-200 tracking-wide">
          {editingModule ? "Edit Module" : "Add New Module"}
        </h2>
      </div>

      <form onSubmit={handleSubmit(onValid)} noValidate className="px-6 py-5">
        {/* 4-column grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {FIELDS.map(({ name, label, placeholder, type, span }) => (
            <div key={name} className={span === 2 ? "col-span-2" : "col-span-1"}>
              <Label>{label}</Label>
              <FieldInput
                type={type}
                placeholder={placeholder}
                min={type === "number" ? 0 : undefined}
                error={errors[name]?.message}
                {...register(name)}
              />
            </div>
          ))}

          {/* Size — auto-calculated, read-only */}
          <div className="col-span-1">
            <Label>
              Size{" "}
              <span className="ml-1 rounded bg-slate-700 px-1.5 py-0.5 text-[10px] text-slate-400 normal-case tracking-normal">
                auto
              </span>
            </Label>
            <input
              value={size}
              disabled
              className="w-full rounded-lg border border-slate-700 px-3 py-2.5 text-sm
                bg-slate-900/50 text-slate-500 cursor-not-allowed select-none"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500
              active:bg-indigo-700 px-5 py-2 text-sm font-medium text-white
              transition-colors shadow-lg shadow-indigo-900/40 disabled:opacity-60"
          >
            {editingModule ? "Update Module" : "Add Module"}
          </button>

          {editingModule && (
            <button
              type="button"
              onClick={() => { reset(DEFAULTS); onCancel(); }}
              className="rounded-lg border border-slate-600 hover:border-slate-400
                px-5 py-2 text-sm font-medium text-slate-300 hover:text-slate-100
                transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}