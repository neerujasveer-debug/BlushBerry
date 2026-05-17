import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldAlert, Droplets, Sun, Moon, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SKIN_TYPES, SKIN_CONCERNS } from '../data/beautyData';
import { cn } from '../lib/utils';

export default function Skincare() {
  const [activeType, setActiveType] = useState(SKIN_TYPES[0]);

  return (
    <div className="pt-32 pb-32 space-y-32">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-end">
        <div className="lg:col-span-8 space-y-10">
          <label className="label-caps">Department of Dermatology</label>
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="serif-italic text-6xl lg:text-9xl font-bold text-brand-green tracking-tighter leading-[0.85]"
          >
            Dermal <br /> <span className="text-brand-rose">Taxonomy.</span>
          </motion.h1>
          <p className="text-brand-muted max-w-2xl text-[16px] leading-relaxed font-medium italic">
            "The discernment of skin type is the prerequisite for clinical efficacy. Every protocol must be calibrated to individual biological markers."
          </p>
        </div>
        <div className="lg:col-span-4 hidden lg:block">
           <div className="aspect-[4/5] bg-brand-bg border border-brand-border p-5 shadow-2xl skew-x-1">
              <img 
                src="./img/skincare.jpg" 
                className="w-full h-full object-cover grayscale-[0.3]"
                alt="Skincare Clinical"
              />
           </div>
        </div>
      </section>

      {/* Visual Break */}
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-3 gap-4 h-[300px]">
         <div className="bg-brand-bg border border-brand-border overflow-hidden">
            <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale" alt="texture" />
         </div>
         <div className="bg-brand-bg border border-brand-border overflow-hidden md:mt-12">
            <img src="https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="texture" />
         </div>
         <div className="hidden md:block bg-brand-bg border border-brand-border overflow-hidden">
            <img src="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale" alt="texture" />
         </div>
      </section>

      {/* Skin Type Taps */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="flex flex-wrap gap-4 mb-20 border-b border-brand-border pb-8">
          {SKIN_TYPES.map((type) => (
            <button
              key={type.type}
              onClick={() => setActiveType(type)}
              className={cn(
                "label-caps px-4 py-2 transition-all border-b-2",
                activeType.type === type.type
                  ? "border-brand-green text-brand-green"
                  : "border-transparent text-brand-muted hover:text-brand-dark"
              )}
            >
              {type.type} Skin
            </button>
          ))}
        </div>

        <motion.div
          key={activeType.type}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-px bg-brand-border border border-brand-border"
        >
          <div className="lg:col-span-5 bg-white p-12 space-y-12 relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-brand-rose/5 rounded-full blur-3xl rounded-full"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <label className="label-caps mb-4 block">Profile Analysis</label>
                  <h2 className="serif-italic text-5xl font-bold tracking-tight">{activeType.type} Morphology</h2>
                </div>
                <div className="w-16 h-16 border border-brand-border p-2 rotate-3 bg-white">
                   <img 
                    src={activeType.type === 'Oily' ? 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=200' : 'https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&q=80&w=200'} 
                    className="w-full h-full object-cover grayscale" 
                    alt="Skin type detail"
                   />
                </div>
              </div>
            </div>
            <p className="text-[16px] text-brand-muted leading-relaxed font-medium relative z-10">{activeType.description}</p>
            
            <div className="space-y-10">
              <div className="space-y-6">
                <h3 className="label-caps flex items-center gap-2 text-brand-green">
                  <Sun className="w-3 h-3" /> Diurnal Protocol
                </h3>
                <ul className="space-y-4">
                  {activeType.routine.morning.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-4 text-[13px] font-medium text-brand-muted">
                      <span className="text-[10px] font-bold text-brand-green shrink-0 mt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6 pt-6 border-t border-brand-border">
                <h3 className="label-caps flex items-center gap-2 text-brand-green">
                  <Moon className="w-3 h-3" /> Nocturnal Protocol
                </h3>
                <ul className="space-y-4">
                  {activeType.routine.night.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-4 text-[13px] font-medium text-brand-muted">
                      <span className="text-[10px] font-bold text-brand-green shrink-0 mt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-px">
            <div className="flex-1 bg-brand-green text-white p-12 space-y-12">
              <div className="flex justify-between items-start">
                <h3 className="serif-italic text-4xl font-bold">Seasonal Modulation</h3>
                <label className="label-caps !text-white/50">Annual Cycle</label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="space-y-6">
                  <h4 className="label-caps !text-brand-rose">Summer</h4>
                  <ul className="space-y-3 text-[12px] font-medium leading-relaxed opacity-80">
                    {activeType.seasonal.summer.map(s => <li key={s} className="before:content-['—'] before:mr-2">{s}</li>)}
                  </ul>
                </div>
                <div className="space-y-6">
                  <h4 className="label-caps !text-brand-rose">Winter</h4>
                  <ul className="space-y-3 text-[12px] font-medium leading-relaxed opacity-80">
                    {activeType.seasonal.winter.map(s => <li key={s} className="before:content-['—'] before:mr-2">{s}</li>)}
                  </ul>
                </div>
                <div className="space-y-6">
                  <h4 className="label-caps !text-brand-rose">Monsoon</h4>
                  <ul className="space-y-3 text-[12px] font-medium leading-relaxed opacity-80">
                    {activeType.seasonal.monsoon.map(s => <li key={s} className="before:content-['—'] before:mr-2">{s}</li>)}
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-brand-bg p-12 flex items-center justify-between gap-12">
              <div className="space-y-4">
                <label className="label-caps">Weekly Augmentation</label>
                <p className="text-[14px] font-medium text-brand-muted max-w-md">
                   Integrating specialized compounds for cellular revitalization.
                   <br />
                   <span className="serif-italic text-lg font-bold text-brand-green block mt-2">{activeType.routine.weekly.join(" + ")}</span>
                </p>
              </div>
              <div className="w-16 h-16 border border-brand-border bg-white flex items-center justify-center shrink-0">
                <Sparkles className="text-brand-green w-5 h-5" />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Concerns Section */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="space-y-4 mb-20">
          <label className="label-caps text-center block">Symptomatic Catalog</label>
          <h2 className="serif-italic text-5xl font-bold tracking-tight text-center">Pathological Inquiries</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {SKIN_CONCERNS.map((concern) => (
            <motion.div
              key={concern.id}
              whileHover={{ y: -5 }}
              className="group border-b border-brand-border pb-12"
            >
              <div className="space-y-8">
                <div className="aspect-square bg-brand-bg border border-brand-border p-2 mb-4 group-hover:p-1 transition-all overflow-hidden">
                   {concern.image ? (
                     <img src={concern.image} className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700" alt={concern.title} />
                   ) : (
                     <div className="w-full h-full bg-brand-bg flex items-center justify-center">
                       <Sparkles className="w-8 h-8 text-brand-muted opacity-20" />
                     </div>
                   )}
                </div>
                <h3 className="serif-italic text-4xl font-bold group-hover:text-brand-green transition-colors">{concern.title}</h3>
                
                <div className="grid grid-cols-1 gap-8">
                   <div>
                    <label className="label-caps mb-4 block scale-75 origin-left">Primary Compounds</label>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-bold uppercase tracking-widest text-brand-muted">
                      {concern.ingredients.slice(0, 3).map((ing, i) => (
                        <span key={ing} className="flex items-center gap-2">
                          {i > 0 && <span className="w-1 h-1 bg-brand-rose rounded-full" />}
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="label-caps mb-4 block scale-75 origin-left">Etiological Factors</label>
                    <ul className="text-[12px] font-medium text-brand-muted space-y-2 italic">
                      {concern.causes.slice(0, 2).map(c => <li key={c} className="before:content-['—'] before:mr-2">{c}</li>)}
                    </ul>
                  </div>
                </div>

                <Link
                  to={`/skincare/${concern.id}`}
                  className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted hover:text-brand-green transition-colors pt-4"
                >
                  Examine Full Dossier
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
