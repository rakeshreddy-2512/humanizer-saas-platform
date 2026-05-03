const sample = { humanized: 'This thoughtfully rewritten paragraph sounds natural and authentic.', aiScore: 72, humanScore: 28, plagiarism: 18 }

export const DashboardPage = () => <div className="grid md:grid-cols-4 gap-4">{Object.entries(sample).map(([k,v]) => <div key={k} className="card"><p className="text-slate-400">{k}</p><p className="font-semibold">{String(v)}</p></div>)}</div>
export const HumanizerPage = () => <Tool title="AI Humanizer" endpoint="/tools/humanize" />
export const DetectorPage = () => <Tool title="AI Detector" endpoint="/tools/detect" />
export const PlagiarismPage = () => <Tool title="Plagiarism Checker" endpoint="/tools/plagiarism" />
export const HistoryPage = () => <div className="card">Recent generations and reports are shown here.</div>
export const ProfilePage = () => <div className="card">User profile, plan, and API usage details.</div>
export const PricingPage = () => <div className="grid md:grid-cols-3 gap-4">{['Starter','Pro','Enterprise'].map(p=><div key={p} className="card"><h3 className="text-xl">{p}</h3><p>$19+</p></div>)}</div>

function Tool({ title }) { return <div className="card space-y-3"><h2 className="text-2xl font-bold">{title}</h2><textarea className="w-full h-40 rounded-lg bg-slate-900 border border-slate-700 p-2" placeholder="Paste text"/><button className="bg-brand px-4 py-2 rounded-lg">Process</button></div> }
