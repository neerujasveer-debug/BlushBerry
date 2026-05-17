import { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, Droplets, Wind, Sparkles, ShowerHead, Info, Scissors, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HAIR_PROBLEMS, HAIR_TYPES } from '../data/haircareData';

export default function Haircare() {
  const [activeTab, setActiveTab] = useState('Problems');

  return (
    <div className="pt-32 pb-32 space-y-32">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-end">
        <div className="lg:col-span-8 space-y-8">
          <label className="label-caps">Department of Trichology</label>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="serif-italic text-6xl lg:text-9xl font-bold text-brand-green tracking-tighter leading-[0.85]"
          >
            Follicular <br /> Integrity
          </motion.h1>
          <p className="text-brand-muted max-w-xl text-[16px] leading-relaxed font-medium italic">
            "The vertex is the summit of biological expression. We provide the clinical protocols to maintain follicular vitality through botanical nutrient integration."
          </p>
        </div>
        <div className="lg:col-span-4 hidden lg:block">
           <div className="aspect-square bg-brand-bg border border-brand-border p-4 shadow-2xl rotate-3">
              <img 
                src="./img/haircare.webp" 
                className="w-full h-full object-cover grayscale-[0.2]"
                alt="Hair Health"
              />
           </div>
        </div>
      </section>

      {/* Hair Types Quick Guide */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-brand-border border border-brand-border mb-32">
          {HAIR_TYPES.map((type) => (
            <div key={type} className="bg-white p-10 flex flex-col items-center gap-6 text-center group hover:bg-brand-bg transition-all cursor-default">
              <div className="w-10 h-10 border border-brand-border flex items-center justify-center text-brand-muted group-hover:bg-brand-rose group-hover:text-white transition-all">
                <Scissors className="w-4 h-4" />
              </div>
              <span className="label-caps text-[10px]">{type} Syntax</span>
            </div>
          ))}
        </div>

        <div className="space-y-4 mb-20">
          <label className="label-caps">Clinical Index</label>
          <h2 className="serif-italic text-5xl font-bold tracking-tight">Follicle Library</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-brand-border border border-brand-border">
          {HAIR_PROBLEMS.map((problem) => (
            <motion.div
              layout
              key={problem.id}
              className="bg-white p-12 space-y-12 group hover:bg-brand-bg transition-colors"
            >
              <div className="flex items-start justify-between">
                <h3 className="serif-italic text-4xl font-bold text-brand-dark group-hover:text-brand-green transition-colors">{problem.title}</h3>
                <div className="w-12 h-12 border border-brand-border flex items-center justify-center text-brand-muted group-hover:bg-brand-rose group-hover:text-white transition-all">
                   <Sparkles className="w-5 h-5" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-10">
                  <div>
                    <label className="label-caps !text-brand-muted opacity-50 mb-4 block scale-75 origin-left">Etiological Factors</label>
                    <ul className="space-y-3 text-[12px] font-medium text-brand-muted italic">
                      {problem.causes.map(c => <li key={c} className="before:content-['—'] before:mr-2">{c}</li>)}
                    </ul>
                  </div>
                  <div>
                    <label className="label-caps !text-brand-muted opacity-50 mb-4 block scale-75 origin-left">Clinical Strategy</label>
                    <ul className="space-y-3 text-[12px] font-bold text-brand-green uppercase tracking-widest">
                      {problem.solutions.map(s => <li key={s} className="flex gap-2"><span>+</span> {s}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-brand-bg p-8 border border-brand-border space-y-4">
                    <label className="label-caps !text-brand-rose">DIY Botanical Mask</label>
                    <ul className="text-[12px] space-y-2 text-brand-muted font-medium leading-relaxed italic">
                      {problem.diyMasks.map(m => <li key={m}>"{m}"</li>)}
                    </ul>
                  </div>
                  <div className="p-8 border border-brand-border space-y-4">
                    <label className="label-caps !text-brand-green">Nutritional Support</label>
                    <ul className="text-[11px] space-y-3 font-bold uppercase tracking-tighter text-brand-muted">
                      {problem.dietSupport.map(d => <li key={d} className="flex items-center gap-2"><div className="w-1 h-1 bg-brand-green rounded-full"/>{d}</li>)}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-10 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                   <label className="label-caps !text-brand-muted opacity-30">Essential Oils</label>
                   <div className="flex flex-wrap gap-2">
                     {problem.oilRecommendations.map(oil => (
                       <span key={oil} className="text-[10px] font-bold text-brand-green border border-brand-green/20 px-3 py-1 bg-white">{oil}</span>
                     ))}
                   </div>
                </div>
                <button className="text-brand-muted hover:text-brand-green transition-colors">
                   <Info className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Routine Section */}
       <section className="bg-brand-green text-white py-32 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-5 bg-white text-brand-dark p-16 shadow-2xl relative overflow-hidden border border-brand-border">
             <div className="relative z-10 space-y-12">
               <div className="space-y-4">
                 <label className="label-caps !text-brand-muted">Protocol 04</label>
                 <h2 className="serif-italic text-5xl font-bold leading-tight tracking-tight">The Weekly <br /> <span className="text-brand-green">Lipid Ritual</span></h2>
               </div>
               <div className="space-y-8">
                 {[
                   { t: 'Detangle', d: 'Neutralize structural tension before lipid integration.' },
                   { t: 'Warm Up', d: 'Calibrate molecular temperature for maximum follicular absorption.' },
                   { t: 'Massage', d: 'Stimulate micro-circulation through rhythmic dermal activation.' },
                   { t: 'Inversion', d: 'Gravitational vascular optimization for the scalp microbiome.' }
                 ].map((step, i) => (
                   <div key={i} className="flex gap-6 items-start">
                     <span className="serif-italic text-3xl font-bold text-brand-green opacity-20">{String(i+1).padStart(2, '0')}</span>
                     <div className="space-y-1">
                       <h4 className="label-caps text-[11px] !text-brand-dark">{step.t}</h4>
                       <p className="text-[13px] text-brand-muted font-medium italic leading-relaxed">{step.d}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
          </div>
          <div className="lg:col-span-7 space-y-12">
             <div className="space-y-6">
               <label className="label-caps !text-white/60">Systemic Standards</label>
               <h2 className="serif-italic text-6xl lg:text-8xl font-bold leading-none tracking-tighter">Baseline <br /> Protocols</h2>
             </div>
             <p className="text-[16px] text-white/70 leading-relaxed font-medium max-w-xl italic">
               "Fundamental hair hygiene requires the calibration of wash frequency and thermal protection. These protocols serve as the chassis for all further specialized care."
             </p>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap- px bg-white/10 border border-white/20">
                <div className="p-10 space-y-8 border-b sm:border-b-0 sm:border-r border-white/10">
                   <h3 className="label-caps !text-white flex items-center gap-3">
                     <ShowerHead className="w-3 h-3 text-brand-rose" /> Cleansing Day
                   </h3>
                   <ul className="text-[12px] space-y-3 font-medium opacity-80 italic">
                     <li>• Sequential double wash syntax</li>
                     <li>• Distal hydration only (ends)</li>
                     <li>• Cryo-rinse (cold water)</li>
                     <li>• Low-friction towel drying</li>
                   </ul>
                </div>
                <div className="p-10 space-y-8">
                   <h3 className="label-caps !text-white flex items-center gap-3">
                     <Wind className="w-3 h-3 text-brand-rose" /> Manipulation
                   </h3>
                   <ul className="text-[12px] space-y-3 font-medium opacity-80 italic">
                     <li>• Mandated thermal shielding</li>
                     <li>• Regulated heat settings</li>
                     <li>• Low-tension hair architecture</li>
                     <li>• Silk-based noctural containment</li>
                   </ul>
                </div>
             </div>
             <Link to="/routine-planner" className="inline-block border border-white/40 text-white px-10 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] hover:bg-white hover:text-brand-green transition-all">
               Synthesize Personal Protocol
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
