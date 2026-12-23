'use client';
import { useEffect, useState } from 'react';

// The home page search form opens /<locale>/tools?q=...; this box applies that query to the server-rendered list.
export default function ToolFilter({ label, empty }: { label: string; empty: string }) {
  const [q, setQ] = useState('');
  const [none, setNone] = useState(false);
  useEffect(() => { setQ(new URLSearchParams(window.location.search).get('q') || ''); }, []);
  useEffect(() => {
    const words = q.toLowerCase().split(/[\s,]+/).filter(Boolean);
    let shown = 0;
    document.querySelectorAll<HTMLElement>('[data-tool]').forEach((el) => {
      const text = `${el.dataset.tool} ${el.textContent}`.toLowerCase();
      el.hidden = !words.every((w) => text.includes(w));
      if (!el.hidden) shown += 1;
    });
    document.querySelectorAll<HTMLElement>('[data-tool-section]').forEach((s) => { s.hidden = !s.querySelector('[data-tool]:not([hidden])'); });
    setNone(shown === 0);
  }, [q]);
  return (
    <div className="mt-6 max-w-md">
      <label className="sr-only" htmlFor="tool-filter">{label}</label>
      <input id="tool-filter" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={label} className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-emerald-500" />
      <p role="status" className="mt-2 text-sm text-slate-600">{none ? empty : ''}</p>
    </div>
  );
}
