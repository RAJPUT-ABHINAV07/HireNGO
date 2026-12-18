const sections = [
  ["Introduction", "These Terms of Service govern use of the HireNGO demonstration website."],
  ["Acceptance of Terms", "By using this website, you agree to these terms."],
  ["Website Usage Rules", "Use the website lawfully and do not attempt to disrupt it or misuse its content."],
  ["User Responsibilities", "You are responsible for the accuracy of information you submit and for respecting nonprofits and volunteers."],
  ["NGO Responsibilities", "NGOs represented in external or demonstration listings remain responsible for their own programs, opportunities, and safeguarding practices."],
  ["Platform Limitations", "HireNGO provides a demonstration connection concept and does not guarantee opportunity availability or independently verify every sample listing."],
  ["Contact Information", "Questions may be sent to contact@hirengo.org."],
];
export default function Terms() {
  return <section className="section"><article className="container max-w-4xl"><p className="eyebrow">Legal</p><h1 className="section-title mt-3">Terms of Service</h1><div className="mt-8 space-y-8">{sections.map(([title,text]) => <section key={title}><h2 className="text-xl font-bold">{title}</h2><p className="mt-3 leading-7 text-slate-600">{text}</p></section>)}</div></article></section>;
}
