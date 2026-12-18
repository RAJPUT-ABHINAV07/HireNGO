import { useState } from "react";
import { Link } from "react-router-dom";
import { HeartHandshake, Camera, UsersRound, BriefcaseBusiness, MessagesSquare } from "lucide-react";
import { apiUrl } from "../lib/api";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  async function subscribe(event) {
    event.preventDefault(); setStatus(""); setError(false); setLoading(true);
    try {
      const response = await fetch(apiUrl("/api/newsletter"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || "Unable to subscribe.");
      setStatus(data.message || "Subscription successful."); setEmail("");
    } catch (err) { setError(true); setStatus(err.message || "Unable to subscribe."); }
    finally { setLoading(false); }
  }
  return (
    <footer id="contact" className="bg-forest text-white">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div><div className="flex items-center gap-2 font-bold"><HeartHandshake />HireNGO</div><p className="mt-4 text-sm leading-6 text-slate-200">Connecting NGOs and volunteers around meaningful community opportunities.</p></div>
        <div><h3 className="font-bold">Sitemap</h3><div className="mt-4 flex flex-col gap-3 text-sm text-slate-200"><Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/opportunities">Opportunities</Link><Link to="/ngo-partners">NGO Partners</Link><Link to="/contact">Contact</Link></div></div>
        <div><h3 className="font-bold">Useful links</h3><div className="mt-4 flex flex-col gap-3 text-sm text-slate-200"><Link to="/terms">Terms of Service</Link><Link to="/privacy">Privacy Policy</Link></div></div>
        <div><h3 className="font-bold">Newsletter</h3><form onSubmit={subscribe} className="mt-4 flex gap-2"><input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="min-w-0 flex-1 rounded-lg px-3 py-2 text-sm text-slate-900" placeholder="Email address" /><button disabled={loading} className="rounded-lg bg-secondary px-3 text-sm font-bold">{loading ? "..." : "Subscribe"}</button></form>{status && <p role="status" className={`mt-3 text-sm ${error ? "text-red-200" : "text-green-200"}`}>{status}</p>}<div className="mt-5 flex gap-3">{[Camera,UsersRound,BriefcaseBusiness,MessagesSquare].map((Icon,i)=><a key={i} href={["https://instagram.com","https://facebook.com","https://linkedin.com","https://x.com"][i]} aria-label="Social media" target="_blank" rel="noreferrer"><Icon size={19}/></a>)}</div></div>
      </div>
      <div className="border-t border-white/15 py-5 text-center text-sm text-slate-200">© 2026 HireNGO. All rights reserved.</div>
    </footer>
  );
}
