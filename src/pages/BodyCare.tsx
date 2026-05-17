import { motion } from 'motion/react';
import { Droplets, Sparkles, ShowerHead, Info, ArrowRight } from 'lucide-react';
import { BODY_CONCERNS } from '../data/bodycareData';

export default function BodyCare() {
  return (
    <div className="pt-32 pb-32 space-y-32 text-brand-dark">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-8 space-y-10">
          <label className="label-caps">Department of Dermal Integrity</label>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="serif-italic text-6xl lg:text-9xl font-bold text-brand-green tracking-tighter leading-[0.85]"
          >
            Total Body <br /> <span className="text-brand-rose">Radiance.</span>
          </motion.h1>
          <p className="text-brand-muted max-w-2xl text-[16px] leading-relaxed font-medium italic">
            "Somatic maintenance extends beyond the facial horizon. We treat the entire corporal expanse as a unified biological system requiring balanced pH and lipid restoration."
          </p>
        </div>
        <div className="lg:col-span-4 hidden lg:block">
           <div className="aspect-[4/5] bg-brand-bg border border-brand-border p-5 shadow-2xl skew-x-1">
              <img 
                src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600" 
                className="w-full h-full object-cover grayscale-[0.3]"
                alt="Body Care"
              />
           </div>
        </div>
      </section>

      {/* Somatic Grid - Extra visual richness */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[400px]">
           <div className="bg-brand-bg border border-brand-border overflow-hidden">
              <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale" />
           </div>
           <div className="bg-brand-bg border border-brand-border overflow-hidden md:mt-12">
              <img src="./img/body1.jpg" className="w-full h-full object-cover" />
           </div>
           <div className="bg-brand-bg border border-brand-border overflow-hidden">
              <img src="https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale" />
           </div>
           <div className="bg-brand-bg border border-brand-border overflow-hidden md:mt-8">
              <img src="./img/body.jpg" className="w-full h-full object-cover" />
           </div>
        </div>
      </section>

      {/* Body Concerns */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="space-y-4 mb-20">
          <label className="label-caps">The Corpus Codex</label>
          <h2 className="serif-italic text-5xl font-bold tracking-tight">Somatic Concerns</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-brand-border border border-brand-border">
          {BODY_CONCERNS.map((concern, idx) => (
            <motion.div
              key={concern.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-12 space-y-12 group hover:bg-brand-bg transition-colors"
            >
              <div className="flex items-center gap-6">
                 <div className="w-12 h-12 border border-brand-border flex items-center justify-center text-brand-muted group-hover:bg-brand-rose group-hover:text-white transition-all">
                   <Droplets className="w-5 h-5" />
                 </div>
                 <h3 className="serif-italic text-4xl font-bold text-brand-dark tracking-tight">{concern.title}</h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-10">
                  <div>
                    <label className="label-caps !text-brand-muted opacity-50 mb-4 block scale-75 origin-left">Primary Etiology</label>
                    <p className="text-[13px] text-brand-muted leading-relaxed font-medium italic">
                      "{concern.causes.join(", ")}"
                    </p>
                  </div>
                  <div>
                    <label className="label-caps !text-brand-muted opacity-50 mb-4 block scale-75 origin-left">Synthesis Strategy</label>
                    <ul className="text-[12px] text-brand-dark space-y-3 font-bold uppercase tracking-widest">
                       {concern.treatments.map(t => <li key={t} className="flex gap-2"><span>+</span> {t}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="bg-brand-bg p-8 border border-brand-border space-y-4">
                   <label className="label-caps !text-brand-rose">Botanical Remedies</label>
                   <ul className="text-[12px] space-y-3 font-medium text-brand-muted">
                     {concern.diyRemedies.map(r => <li key={r} className="flex gap-3"><div className="w-1 h-1 bg-brand-rose rounded-full mt-1.5"/>{r}</li>)}
                   </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-12 pt-10 border-t border-brand-border">
                <div className="space-y-4">
                  <label className="label-caps !text-brand-green">Clinical Mandates</label>
                  <ul className="text-[11px] text-brand-muted space-y-2 font-medium italic">
                    {concern.dos.map(d => <li key={d}>• {d}</li>)}
                  </ul>
                </div>
                <div className="space-y-4">
                  <label className="label-caps !text-brand-rose">Contraindications</label>
                  <ul className="text-[11px] text-brand-muted space-y-2 font-medium italic">
                    {concern.donts.map(d => <li key={d}>• {d}</li>)}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Routine Highlight */}
      <section className="bg-brand-dark text-white py-32 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <label className="label-caps !text-white/40">Somatic Ritual</label>
              <h2 className="serif-italic text-6xl lg:text-9xl font-bold leading-none tracking-tighter">The Art of <br /> Somatic <span className="text-brand-rose">Polish</span></h2>
            </div>
            <p className="text-[16px] opacity-70 leading-relaxed max-w-xl font-medium italic">
              "Systemic exfoliation and occlusive hydration are the dual pillars of corporal luminosity. Our polishing ritual integrates physical and chemical exfoliants for a renewed dermal surface."
            </p>
            <div className="grid grid-cols-2 gap-px bg-white/10 border border-white/20">
               {[
                 { s: '01', t: 'Mechanical Stimulation', d: 'Dry brush the epidermal surface to activate lymphatic circulation.' },
                 { s: '02', t: 'Granular Exfoliation', d: 'Utilize gentle botanical scrubs on damp dermal tissue.' },
                 { s: '03', t: 'Thermal Neutralization', d: 'Rinse with lukewarm aqueous solution; avoid thermal shock.' },
                 { s: '04', t: 'Occlusive Integration', d: 'Seal moisture with lipid-rich emollients on damp skin.' }
               ].map((step, i) => (
                 <div key={i} className="p-8 space-y-4 border border-white/10">
                   <h4 className="label-caps !text-brand-rose !text-[10px]">{step.s} — {step.t}</h4>
                   <p className="text-[12px] opacity-60 italic leading-relaxed">{step.d}</p>
                 </div>
               ))}
            </div>
          </div>
          <div className="lg:col-span-5 relative">
             <div className="aspect-[4/5] bg-white p-4 shadow-2xl relative z-10 border border-white/20 group">
               <img src="./img/body2.jpg" className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000" />
               <div className="absolute inset-0 bg-brand-green/20 mix-blend-multiply opacity-40 group-hover:opacity-0 transition-opacity duration-1000"></div>
             </div>
             <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-brand-rose/20 rounded-full blur-[100px] -z-0"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
