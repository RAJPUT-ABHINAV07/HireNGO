import { HeartHandshake, ShieldCheck, Users, HandHeart, UserRound } from "lucide-react";

const values = [
  [HeartHandshake, "Compassion", "We approach every community need with empathy and care."],
  [ShieldCheck, "Transparency", "We communicate clearly and responsibly about how the platform is used."],
  [Users, "Community", "We believe lasting progress is created when people work together."],
  [HandHeart, "Service", "We encourage meaningful service that respects communities and local needs."],
];

export default function About() {
  return (
    <div>
      <section className="bg-light section"><div className="container max-w-4xl text-center"><p className="eyebrow">About HireNGO</p><h1 className="mt-3 section-title">Connecting people and purpose</h1><p className="mt-5 text-lg leading-8 text-slate-600">HireNGO is a demonstration platform concept that helps nonprofit organizations and volunteers discover one another around shared causes and community opportunities.</p></div></section>
      <section className="section"><div className="container grid gap-6 md:grid-cols-2">
        <article className="card"><p className="eyebrow">Mission</p><p className="mt-4 text-xl leading-8">Our mission is to connect nonprofit organizations with passionate individuals to create meaningful and sustainable social impact.</p></article>
        <article className="card"><p className="eyebrow">Vision</p><p className="mt-4 text-xl leading-8">Our vision is to build a connected community where everyone has the opportunity to contribute towards a better society.</p></article>
      </div></section>
      <section className="section bg-light"><div className="container"><h2 className="section-title text-center">Our core values</h2><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{values.map(([Icon,title,desc]) => <article className="card text-center" key={title}><Icon className="mx-auto text-secondary" /><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-3 text-sm text-slate-600">{desc}</p></article>)}</div></div></section>
      <section className="section"><div className="container"><h2 className="section-title text-center">Advisory board — sample profiles</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{["Community Advisor","Social Impact Advisor","Volunteer Engagement Advisor"].map((role,i) => <article className="card text-center" key={role}><div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand-light"><UserRound size={44} className="text-secondary" /></div><h3 className="mt-5 font-bold">Sample Profile {i+1}</h3><p className="mt-1 text-sm font-semibold text-secondary">{role}</p><p className="mt-3 text-sm text-slate-600">Illustrative profile created for this demonstration website, not a statement about a real advisory board member.</p></article>)}</div></div></section>
    </div>
  );
}
