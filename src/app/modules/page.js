// app/modules/page.js
"use client";

import { useEffect, useState } from "react";
import ModuleForm from "../components/ModuleForm";
import { useRouter } from "next/navigation";

// ── Icons ─────────────────────────────────────────────────────────────────────
function IconEdit() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M11.5 2.5l2 2-9 9H2.5v-2l9-9z" strokeLinejoin="round" />
    </svg>
  );
}
function IconTrash() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2 4h12M6 4V2h4v2M5 4l1 10h4l1-10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconBox() {
  return (
    <svg className="h-8 w-8 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" /><path d="M3 8l9 5 9-5M12 13v8" />
    </svg>
  );
}
function IconLoader() {
  return (
    <svg className="h-5 w-5 animate-spin text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
    </svg>
  );
}

// ── Chip ──────────────────────────────────────────────────────────────────────
function Chip({ value }) {
  return (
    <span className="inline-flex items-center justify-center min-w-[2rem] rounded
      bg-slate-700/80 px-2 py-0.5 text-xs font-mono text-slate-300">
      {value}
    </span>
  );
}

// ── Inline delete confirmation ────────────────────────────────────────────────
function DeleteButton({ onConfirm, disabled }) {
  const [confirming, setConfirming] = useState(false);
  if (confirming) {
    return (
      <span className="inline-flex items-center gap-1">
        <button
          onClick={onConfirm}
          disabled={disabled}
          className="rounded px-2 py-1 text-xs font-medium bg-rose-600 hover:bg-rose-500
            text-white transition-colors disabled:opacity-50"
        >
          Confirm
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="rounded px-2 py-1 text-xs font-medium border border-slate-600
            hover:border-slate-400 text-slate-400 hover:text-slate-200 transition-colors"
        >
          No
        </button>
      </span>
    );
  }
  return (
    <button
      onClick={() => setConfirming(true)}
      className="inline-flex items-center justify-center h-7 w-7 rounded
        text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 transition-colors"
      title="Delete"
    >
      <IconTrash />
    </button>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ModulesPage() {
  const [modules, setModules]           = useState([]);
  const [editingModule, setEditingModule] = useState(null);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);
  const router = useRouter();

  // ── Fetch all ──────────────────────────────────────────────────────────────
  const fetchModules = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/modules");
      if (!res.ok) throw new Error("Failed to load modules");
      setModules(await res.json());
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchModules(); }, []);

  // ── Create or Update ───────────────────────────────────────────────────────
  const handleSubmit = async (module) => {
    try {
      if (editingModule) {
        // UPDATE
        const res = await fetch(`/api/modules/${editingModule.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(module),
        });
        if (!res.ok) throw new Error("Failed to update module");
        const updated = await res.json();
        setModules((prev) => prev.map((m) => m.id === updated.id ? updated : m));
        setEditingModule(null);
      } else {
        // CREATE
        const res = await fetch("/api/modules", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(module),
        });
        if (!res.ok) throw new Error("Failed to create module");
        const created = await res.json();
        setModules((prev) => [...prev, created]);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // ── Delete ─────────────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/modules/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete module");
      setModules((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4">
      <button className="cursor-pointer" onClick={()=>router.back()}>Back</button>
      <div className="max-w-5xl mx-auto space-y-8">

        {/* ── Heading ─────────────────────────────────────────────── */}
        <div>
          <p className="text-xs font-medium text-indigo-400 uppercase tracking-widest mb-1">
            Inventory
          </p>
          <h1 className="text-2xl font-bold text-slate-100 tracking-tight">
            Module Management
          </h1>
        </div>

        {/* ── Error banner ────────────────────────────────────────── */}
        {error && (
          <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-400 flex items-center justify-between">
            {error}
            <button onClick={() => setError(null)} className="text-rose-400 hover:text-rose-200 ml-4">✕</button>
          </div>
        )}

        {/* ── Form ────────────────────────────────────────────────── */}
        <ModuleForm
          onSubmit={handleSubmit}
          editingModule={editingModule}
          onCancel={() => setEditingModule(null)}
        />

        {/* ── Table card ──────────────────────────────────────────── */}
        <div className="rounded-xl border border-slate-700 overflow-hidden shadow-xl">

          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-700 bg-slate-800/80">
            <span className="text-sm font-semibold text-slate-200">Modules</span>
            <span className="rounded-full bg-slate-700 px-2.5 py-0.5 text-xs text-slate-400 tabular-nums">
              {modules.length}
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20 bg-slate-900 gap-3">
              <IconLoader />
              <span className="text-sm text-slate-500">Loading modules…</span>
            </div>
          ) : modules.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3 bg-slate-900">
              <IconBox />
              <p className="text-sm text-slate-500">No modules yet — add one above.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-800/60 border-b border-slate-700">
                    {["Name", "Number", "UI", "AO", "DO", "Size", "HSN", "COO", "Price (₹)", ""].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-widest whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {modules.map((m) => (
                    <tr key={m.id} className="bg-slate-900 hover:bg-slate-800/60 transition-colors group">
                      <td className="px-4 py-3 font-medium text-slate-200 whitespace-nowrap">{m.name}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-400 whitespace-nowrap">{m.number}</td>
                      <td className="px-4 py-3"><Chip value={m.ui} /></td>
                      <td className="px-4 py-3"><Chip value={m.ao} /></td>
                      <td className="px-4 py-3"><Chip value={m.do} /></td>
                      <td className="px-4 py-3 text-slate-500 text-xs tabular-nums">{m.size ?? "—"}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-400">{m.hsnCode}</td>
                      <td className="px-4 py-3 text-slate-400">{m.coo}</td>
                      <td className="px-4 py-3 font-mono text-slate-200 tabular-nums">
                        {Number(m.price).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setEditingModule(m)}
                            className="inline-flex items-center justify-center h-7 w-7 rounded
                              text-slate-500 hover:text-indigo-400 hover:bg-indigo-400/10 transition-colors"
                            title="Edit"
                          >
                            <IconEdit />
                          </button>
                          <DeleteButton onConfirm={() => handleDelete(m.id)} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}