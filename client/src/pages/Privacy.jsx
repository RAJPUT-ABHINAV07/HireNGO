const sections = [
  ["Introduction", "This policy describes the limited data handled by this HireNGO demonstration."],
  ["Information We Collect", "The implemented newsletter feature collects the email address submitted through the subscription form."],
  ["How Information Is Used", "A submitted email address is used to store and identify a newsletter subscription."],
  ["Data Storage", "Newsletter addresses are stored in MongoDB through the Express and Mongoose backend when MongoDB is configured."],
  ["Data Protection", "The project uses a MongoDB connection configured by environment variables and does not contain a claim of independent legal or security certification."],
  ["Information Sharing", "The implemented application does not include a service for sharing newsletter addresses with third parties."],
  ["User Privacy Rights", "Users may contact the project owner to ask about or request removal of a stored newsletter subscription."],
  ["Contact Information", "Privacy questions may be sent to contact@hirengo.org."],
];
export default function Privacy() {
  return <section className="section"><article className="container max-w-4xl"><p className="eyebrow">Legal</p><h1 className="section-title mt-3">Privacy Policy</h1><div className="mt-8 space-y-8">{sections.map(([title,text]) => <section key={title}><h2 className="text-xl font-bold">{title}</h2><p className="mt-3 leading-7 text-slate-600">{text}</p></section>)}</div></article></section>;
}
