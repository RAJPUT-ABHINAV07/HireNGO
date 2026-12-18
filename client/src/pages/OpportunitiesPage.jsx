import { useMemo, useState } from "react";
import { Building2, MapPin } from "lucide-react";
import { categories, opportunities } from "../data/opportunities";

export default function OpportunitiesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const filtered = useMemo(() => opportunities.filter((item) => {
    const text = `${item.title} ${item.ngo} ${item.location} ${item.description}`.toLowerCase();
    return (!category || item.category === category) && (!query.trim() || text.includes(query.trim().toLowerCase()));
  }), [query, category]);

  return (
    <section className="section bg-light">
      <div className="container">
        <p className="eyebrow">Volunteer with purpose</p>
        <h1 className="mt-3 section-title">Opportunities</h1>
        <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm sm:flex-row">
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 rounded-lg border px-4 py-3" placeholder="Search opportunities" />
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-lg border px-4 py-3">
            <option value="">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          <button type="button" onClick={() => { setQuery(""); setCategory(""); }} className="btn-primary">Reset</button>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article key={item.title} className="card">
              <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-secondary">{item.category}</span>
              <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
              <p className="mt-3 text-sm text-slate-600">{item.description}</p>
              <div className="mt-5 flex flex-col gap-2 text-sm text-slate-500"><span className="flex items-center gap-2"><Building2 size={16} />{item.ngo}</span><span className="flex items-center gap-2"><MapPin size={16} />{item.location}</span></div>
            </article>
          ))}
          {!filtered.length && <p className="card col-span-full">No matching sample opportunities.</p>}
        </div>
      </div>
    </section>
  );
}
