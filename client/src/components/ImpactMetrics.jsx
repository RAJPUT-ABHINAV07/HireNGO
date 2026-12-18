import { useEffect, useRef, useState } from "react";
import { Building2, BriefcaseBusiness, UsersRound } from "lucide-react";

function Counter({ value }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const duration = 900;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.floor(value * progress));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.35 });
    if (node) observer.observe(node);
    return () => observer.disconnect();
  }, [value]);
  return <strong ref={ref} className="text-4xl text-forest">{count.toLocaleString()}+</strong>;
}

export default function ImpactMetrics() {
  const metrics = [[Building2, "NGOs Joined", 48], [BriefcaseBusiness, "Jobs Posted", 120], [UsersRound, "Volunteers Placed", 320]];
  return (
    <section className="section bg-light">
      <div className="container"><p className="eyebrow text-center">Demo figures</p><h2 className="mt-2 section-title text-center">Our Impact in Numbers</h2><p className="mt-3 text-center text-sm text-slate-500">Illustrative sample numbers, not verified organizational impact claims.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">{metrics.map(([Icon,label,value]) => <article key={label} className="card text-center"><Icon className="mx-auto text-secondary" /><Counter value={value} /><p className="mt-2 font-semibold text-slate-700">{label}</p></article>)}</div>
      </div>
    </section>
  );
}
