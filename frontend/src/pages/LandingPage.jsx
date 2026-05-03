import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import FeatureCard from '../components/FeatureCard'

export default function LandingPage() {
  return <div className="max-w-6xl mx-auto p-6 space-y-10">
    <section className="text-center py-16">
      <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-5xl font-extrabold">AI Humanizer + Detection Platform</motion.h1>
      <p className="text-slate-300 mt-5">Stealth-grade humanization, plagiarism checks, and readability insights.</p>
      <Link to="/register" className="inline-block mt-6 bg-brand px-6 py-3 rounded-xl">Start Free Trial</Link>
    </section>
    <section className="grid md:grid-cols-3 gap-4">{[
      ['AI Humanizer', 'Academic, Casual, Professional, SEO, and Creative modes.'],
      ['AI Detector', 'Sentence-level AI confidence and suspicious line highlighting.'],
      ['Plagiarism Engine', 'Similarity scoring, source matching, and PDF reports.']
    ].map(([title, desc]) => <FeatureCard key={title} title={title} desc={desc} />)}</section>
  </div>
}
