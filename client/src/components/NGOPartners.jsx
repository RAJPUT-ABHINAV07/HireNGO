export default function NGOPartners() {
  const names = ["Helping Hands", "Smile Foundation", "Goonj", "Akshaya Patra", "CRY"];
  return (
    <section id="partners" className="section overflow-hidden bg-white">
      <div className="container text-center">
        <p className="eyebrow">Community network</p>
        <h2 className="mt-2 section-title">Trusted NGO Partners</h2>
        <p className="mt-3 text-slate-600">Together, we are building stronger and more connected communities.</p>
        <p className="mt-2 text-xs text-slate-500">Sample names shown for demonstration only; no partnership status is claimed.</p>
      </div>
      <div className="marquee mt-9">
        <div className="marquee-track">
          {[...names, ...names].map((name, index) => <div className="partner-logo" key={`${name}-${index}`}>{name}</div>)}
        </div>
      </div>
    </section>
  );
}
