import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Building2 } from "lucide-react";
import NGOPartners from "../components/NGOPartners";
import ImpactMetrics from "../components/ImpactMetrics";
import { categories } from "../data/opportunities";
import { getJobs } from "../services/jobService";

export default function Home() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [submittedCategory, setSubmittedCategory] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const data = await getJobs({
          search: submittedQuery,
          cause: submittedCategory,
          limit: 6,
        });
        setJobs(data.jobs || []);
      } catch {
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, [submittedQuery, submittedCategory]);

  function search(event) {
    event.preventDefault();
    setSubmittedQuery(query.trim());
    setSubmittedCategory(active);
  }
  function reset() {
    setQuery(""); setActive(""); setSubmittedQuery(""); setSubmittedCategory("");
  }

  return (
    <>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container relative z-10 py-24 text-white md:py-32">
          <div className="max-w-3xl">
            <p className="eyebrow text-white">Community-powered change</p>
            <h1 className="mt-4 text-5xl font-bold leading-tight md:text-7xl">Connect. Volunteer.<br />Make an Impact.</h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-200">Bringing NGOs and passionate volunteers together to create meaningful change in communities.</p>
            <form onSubmit={search} className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 sm:flex-row">
              <label className="flex flex-1 items-center gap-3 px-3 text-slate-500"><Search size={20} /><span className="sr-only">Search opportunities</span><input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full py-3 text-slate-900 outline-none" placeholder="Search opportunities, NGOs, or locations" /></label>
              <button className="btn-primary rounded-xl">Search</button>
            </form>
            <div className="mt-5 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    const nextCategory = active === category ? "" : category;
                    setActive(nextCategory);
                    setSubmittedCategory(nextCategory);
                  }}
                  className={`category-tag ${active === category ? "active" : ""}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="opportunities" className="section bg-light">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><p className="eyebrow">Find your next opportunity</p><h2 className="mt-2 section-title">Volunteer opportunities</h2></div>
            {(submittedQuery || submittedCategory) && <button onClick={reset} className="text-sm font-bold text-secondary underline">Reset filters</button>}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job) => (
              <Link key={job._id} to={`/jobs/${job._id}`} className="card">
                <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-secondary">{job.cause}</span>
                <h3 className="mt-5 text-xl font-bold">{job.title}</h3>
                <p className="mt-3 text-sm text-slate-600">{job.description}</p>
                <div className="mt-5 flex flex-col gap-2 text-sm text-slate-500"><span className="flex items-center gap-2"><Building2 size={16} />{job.organization}</span><span className="flex items-center gap-2"><MapPin size={16} />{job.city}</span></div>
              </Link>
            ))}
            {loading && <p className="card col-span-full text-slate-600">Loading opportunities...</p>}
            {!loading && !jobs.length && <p className="card col-span-full text-slate-600">No matching opportunities. Try a different keyword or category.</p>}
          </div>
        </div>
      </section>
      <NGOPartners />
      <ImpactMetrics />
    </>
  );
}
