import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HeartHandshake, Menu, X } from "lucide-react";

const links = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/opportunities", "Opportunities"],
  ["/jobs", "Jobs"],
  ["/ngo-partners", "NGO Partners"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-slate-900">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest"><HeartHandshake className="text-white" /></span>
          <span>Hire<span className="text-secondary">NGO</span></span>
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>{label}</NavLink>
          ))}
          <Link to="/opportunities" className="btn-primary">Get Started</Link>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t bg-white px-6 pb-6 md:hidden">
          <div className="container flex flex-col gap-4 pt-5">
            {links.map(([to, label]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="font-semibold text-slate-700">{label}</Link>)}
            <Link to="/opportunities" onClick={() => setOpen(false)} className="btn-primary text-center">Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
