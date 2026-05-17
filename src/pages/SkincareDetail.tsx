import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, XCircle, Beaker, Apple, Stethoscope, Lightbulb, Sparkles, Info } from 'lucide-react';
import { SKIN_CONCERNS } from '../data/beautyData';

export default function SkincareDetail() {
  const { id } = useParams();
  const concern = SKIN_CONCERNS.find(c => c.id === id);

  if (!concern) return <div className="pt-32 text-center serif-italic text-2xl">Dossier not found</div>;

  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-8">
        <Link to="/skincare" className="inline-flex items-center gap-2 text-brand-muted hover:text-brand-green transition-colors mb-16 group uppercase text-[10px] font-bold tracking-[0.2em]">
          <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
          Back to Index
        </Link>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start mb-24 border-b border-brand-border pb-24">
          <div className="lg:col-span-7 space-y-12">
            <div>
              <label className="label-caps mb-4 block animate-in fade-in slide-in-from-left-4 duration-700">Clinical Dossier</label>
              <h1 className="serif-italic text-6xl lg:text-8xl font-bold text-brand-green leading-[0.9] tracking-tighter">{concern.title}</h1>
            </div>
            
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {concern.ingredients.map(ing => (
                <span key={ing} className="text-[11px] font-bold uppercase tracking-widest text-brand-muted flex items-center gap-2">
                  <div className="w-1 h-1 bg-brand-rose rounded-full" />
                  {ing}
                </span>
              ))}
            </div>
            
            <div className="bg-brand-bg p-12 border border-brand-border">
              <h3 className="label-caps flex items-center gap-3 mb-10 text-brand-green">
                 <Beaker className="w-3 h-3" /> Targeted Protocol
              </h3>
              <ul className="space-y-6">
                {concern.dailyRoutine.map((step, idx) => (
                  <li key={idx} className="flex gap-6 border-b border-white pb-6 last:border-0 last:pb-0">
                    <span className="text-[10px] font-bold text-brand-green opacity-40">{String(idx+1).padStart(2, '0')}</span>
                    <span className="text-[14px] font-medium leading-relaxed text-brand-muted italic">"{step}"</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-12 h-full flex flex-col">
            <div className="aspect-[4/5] bg-brand-bg border border-brand-border p-4 shadow-xl">
               <img src="https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover grayscale-[0.3]" alt={concern.title} />
            </div>
            <div className="grid grid-cols-2 gap-px bg-brand-border border border-brand-border">
              <div className="bg-white p-6 space-y-4">
                <label className="label-caps !text-brand-rose !text-[9px]">Etiological Factors</label>
                <ul className="space-y-3 text-[12px] font-medium text-brand-muted leading-relaxed">
                  {concern.causes.map(c => <li key={c} className="before:content-['—'] before:mr-1 truncate">{c}</li>)}
                </ul>
              </div>
              <div className="bg-white p-6 space-y-4">
                <label className="label-caps !text-[9px]">Manifestations</label>
                <ul className="space-y-3 text-[12px] font-medium text-brand-muted leading-relaxed">
                  {concern.symptoms.map(s => <li key={s} className="before:content-['—'] before:mr-1 font-bold italic truncate">{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Botanical Alternatives */}
        <section className="bg-brand-green text-white p-20 mb-24 relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-8 space-y-12">
               <div className="space-y-4">
                  <label className="label-caps !text-white/40">Holistic Integration</label>
                  <h3 className="serif-italic text-5xl font-bold tracking-tight text-white mb-6">Botanical & DIY Alternatives</h3>
               </div>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                {concern.diyRemedies.map(remedy => (
                  <div key={remedy} className="flex gap-6 items-start group">
                    <div className="w-10 h-10 border border-white/20 flex items-center justify-center shrink-0 group-hover:bg-brand-rose transition-colors">
                       <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-[14px] font-medium leading-relaxed opacity-80">{remedy}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4 hidden lg:block">
               <div className="aspect-square bg-white/10 border border-white/10 p-4 transform rotate-3">
                  <img src="https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="botanical" />
               </div>
            </div>
          </div>
        </section>

        {/* Dos and Donts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-brand-border border border-brand-border mb-24">
          <div className="bg-white p-16 space-y-12">
            <h3 className="serif-italic text-5xl font-bold tracking-tight text-brand-green">Protocol Adherence</h3>
            <ul className="space-y-6">
              {concern.dos.map(item => (
                <li key={item} className="flex gap-6 text-[14px] font-medium text-brand-muted leading-relaxed group">
                  <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-brand-bg p-16 space-y-12">
            <h3 className="serif-italic text-5xl font-bold tracking-tight text-brand-rose">Prohibited Actions</h3>
            <ul className="space-y-6">
              {concern.donts.map(item => (
                <li key={item} className="flex gap-6 text-[14px] font-medium text-brand-muted leading-relaxed">
                  <XCircle className="w-5 h-5 text-brand-rose shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Doctor Advice */}
        <div className="bg-brand-dark text-white p-20 relative overflow-hidden flex flex-col md:flex-row gap-16 items-center">
            <div className="w-24 h-24 border border-white/20 flex items-center justify-center shrink-0">
               <Stethoscope className="w-8 h-8 text-brand-rose" />
            </div>
            <div className="space-y-8 flex-1">
              <label className="label-caps !text-white/40">Clinical Advice</label>
              <h2 className="serif-italic text-4xl lg:text-5xl font-bold leading-tight">When to seek professional intervention.</h2>
              <p className="text-xl leading-relaxed text-white/70 italic max-w-4xl">
                 "{concern.doctorAdvice}"
              </p>
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-brand-rose">
                 <Info className="w-3 h-3" />
                 Disclaimer: Information provided is for educational purposes only.
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
