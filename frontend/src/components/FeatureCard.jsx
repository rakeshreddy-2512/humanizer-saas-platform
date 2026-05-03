export default function FeatureCard({ title, desc }) {
  return <div className="card"><h3 className="text-lg font-semibold">{title}</h3><p className="text-slate-300 mt-2">{desc}</p></div>
}
