import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Building2, MapPin } from "lucide-react";
import { categories } from "../data/opportunities";
import { getJobs } from "../services/jobService";

export default function OpportunitiesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const data = await getJobs({
          search: query,
          cause: category,
          limit: 50,
        });
        setJobs(data.jobs || []);
      } catch {
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    const timeout = window.setTimeout(fetchJobs, 250);
    return () => window.clearTimeout(timeout);
  }, [query, category]);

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
          {jobs.map((job) => (
            <Link key={job._id} to={`/jobs/${job._id}`} className="card">
              <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-secondary">{job.cause}</span>
              <h2 className="mt-5 text-xl font-bold">{job.title}</h2>
              <p className="mt-3 text-sm text-slate-600">{job.description}</p>
              <div className="mt-5 flex flex-col gap-2 text-sm text-slate-500">
                <span className="flex items-center gap-2"><Building2 size={16} />{job.organization}</span>
                <span className="flex items-center gap-2"><MapPin size={16} />{job.city}</span>
              </div>
            </Link>
          ))}
          {loading && <p className="card col-span-full">Loading opportunities...</p>}
          {!loading && !jobs.length && <p className="card col-span-full">No matching opportunities.</p>}
        </div>
      </div>
    </section>
  );
}
