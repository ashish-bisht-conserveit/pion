"use client";

import { useState, useEffect } from "react";
import { calculateModules } from "../utils/calculate";

export default function PionCalculator() {
  const [input, setInput] = useState({ aI: 0, dI: 0, aO: 0, dO: 0 });
  const [modules, setModules] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ── Fetch modules from DB once on mount ───────────────────────────────────
  useEffect(() => {
    const fetchModules = async () => {
      try {
        const res = await fetch("/api/modules");
        if (!res.ok) throw new Error("Failed to load modules");
        setModules(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchModules();
  }, []);

  // ── Re-run calculation whenever input or modules change ───────────────────
  useEffect(() => {
    if (modules.length === 0) return;
    const res = calculateModules(input, modules);
    const response = {};
    res?.combination?.forEach((item) => {
      response[item] = (response[item] ?? 0) + 1;
    });
    setResult(response);
  }, [input, modules]);

  const handleChange = (key, value) => {
    setInput((prev) => ({ ...prev, [key]: Number(value) }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-8">

        {/* ── Heading ───────────────────────────────────────────────── */}
        <div>
          <p className="text-xs font-medium text-indigo-400 uppercase tracking-widest mb-1">
            Tool
          </p>
          <h1 className="text-2xl font-bold tracking-tight">PION Calculator</h1>
        </div>

        {/* ── Error ─────────────────────────────────────────────────── */}
        {error && (
          <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-400 flex items-center justify-between">
            {error}
            <button onClick={() => setError(null)} className="ml-4 hover:text-rose-200">✕</button>
          </div>
        )}

        {/* ── Input card ────────────────────────────────────────────── */}
        <div className="rounded-xl border border-slate-700 bg-slate-800/60 shadow-xl">
          <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-700">
            <div className="h-2 w-2 rounded-full bg-indigo-400" />
            <h2 className="text-sm font-semibold text-slate-200 tracking-wide">
              I/O Requirements
            </h2>
          </div>

          <div className="px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { key: "aI", label: "Analog In" },
              { key: "dI", label: "Digital In" },
              { key: "aO", label: "Analog Out" },
              { key: "dO", label: "Digital Out" },
            ].map(({ key, label }) => (
              <div key={key}>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-widest mb-1.5">
                  {label}
                </label>
                <input
                  type="number"
                  min={0}
                  defaultValue={0}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="w-full rounded-lg border border-slate-700 hover:border-slate-500
                    bg-slate-900 px-3 py-2.5 text-sm text-slate-100
                    placeholder:text-slate-600 outline-none
                    focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                    transition-colors"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── Results card ──────────────────────────────────────────── */}
        {loading ? (
          <div className="flex items-center justify-center py-16 gap-3 rounded-xl border border-slate-700 bg-slate-900">
            <svg className="h-5 w-5 animate-spin text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
            </svg>
            <span className="text-sm text-slate-500">Loading modules…</span>
          </div>
        ) : result && Object.keys(result).length > 0 ? (
          <div className="rounded-xl border border-slate-700 bg-slate-800/60 shadow-xl">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-700">
              <div className="h-2 w-2 rounded-full bg-emerald-400" />
              <h2 className="text-sm font-semibold text-slate-200 tracking-wide">
                Results
              </h2>
            </div>

            <div className="px-6 py-5 space-y-3">
              {Object.entries(result).map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-center justify-between py-2.5 border-b border-slate-700/60 last:border-0"
                >
                  <span className="text-sm text-slate-400 font-mono">{key}</span>
                  <span className="inline-flex items-center justify-center min-w-[3rem] rounded-lg
                    bg-slate-700/80 px-3 py-1 text-sm font-mono font-medium text-slate-100 tabular-nums">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : !loading && modules.length === 0 ? (
          <div className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-12 text-center">
            <p className="text-sm text-slate-500">
              No modules found. Add some in{" "}
              <a href="/modules" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-2">
                Module Management
              </a>
              .
            </p>
          </div>
        ) : null}

      </div>
    </div>
  );
}