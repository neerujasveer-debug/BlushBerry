import { motion } from 'motion/react';
import { Eye, Clock, Moon, Sparkles, ShieldAlert, ArrowRight } from 'lucide-react';
import { EYE_CARE } from '../data/bodycareData';

export default function Eyecare() {
  return (
    <div className="pt-32 pb-32 space-y-32">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-8 space-y-10">
          <label className="label-caps">Department of Ocular Aesthetics</label>
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="serif-italic text-6xl lg:text-9xl font-bold text-brand-green tracking-tighter leading-[0.85]"
          >
            Vision of <br /> <span className="text-brand-rose">Clarity.</span>
          </motion.h1>
          <p className="text-brand-muted max-w-2xl text-[16px] leading-relaxed font-medium italic">
            "The periocular region presents the most delicate dermal substrate. Our protocols focus on structural reinforcement and vascular optimization to resolve fatigue and oxidative stress."
          </p>
        </div>
        <div className="lg:col-span-4 hidden lg:block">
           <div className="aspect-square bg-brand-bg border border-brand-border p-6 shadow-2xl overflow-hidden relative group">
              <img 
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=600" 
                className="w-full h-full object-cover grayscale-[0.3]"
                alt="Eye Care"
              />
              <div className="absolute inset-0 bg-brand-rose/10 mix-blend-multiply transition-opacity opacity-50 group-hover:opacity-0"></div>
           </div>
        </div>
      </section>

      {/* Main Focus */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="space-y-4 mb-20">
          <label className="label-caps">Clinical Focus</label>
          <h2 className="serif-italic text-5xl font-bold tracking-tight">Ocular Manifestations</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border border border-brand-border">
          {EYE_CARE.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -1 }}
              className="bg-white p-12 space-y-10 group hover:bg-brand-bg transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 border border-brand-border flex items-center justify-center text-brand-muted group-hover:bg-brand-rose group-hover:text-white transition-all">
                  <Eye className="w-5 h-5" />
                </div>
                <Sparkles className="w-4 h-4 text-brand-border" />
              </div>

              <h2 className="serif-italic text-4xl font-bold text-brand-dark group-hover:text-brand-green transition-colors">{item.title}</h2>
              
              <div className="space-y-8">
                <div>
                  <label className="label-caps !text-brand-muted opacity-50 mb-3 block scale-75 origin-left">Primary Etiology</label>
                  <p className="text-[13px] text-brand-muted font-medium italic">"{item.causes.join(", ")}"</p>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <label className="label-caps !text-brand-green mb-3 block scale-75 origin-left">Botanical Fixes</label>
                    <ul className="text-[11px] text-brand-muted space-y-2 font-medium italic">
                      {item.remedies.map(r => <li key={r} className="flex gap-2"><div className="w-1 h-1 bg-brand-green rounded-full mt-1.5 shrink-0" />{r}</li>)}
                    </ul>
                  </div>
                  <div>
                    <label className="label-caps !text-brand-muted mb-3 block scale-75 origin-left">Lifestyle Fixes</label>
                    <ul className="text-[11px] text-brand-muted space-y-2 font-medium italic">
                      {item.lifestyleFixes.map(f => <li key={f}>• {f}</li>)}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-brand-bg p-6 border border-brand-border text-brand-rose text-[11px] leading-relaxed flex gap-3 italic">
                 <ShieldAlert className="w-4 h-4 shrink-0" />
                 <p>{item.medicalCaution}</p>
              </div>
            </motion.div>
          ))}

          {/* Static Intensive Care Card */}
          <div className="bg-brand-green text-white p-12 space-y-12">
             <div className="space-y-4">
                <label className="label-caps !text-white/40">Intensive Protocol</label>
                <h3 className="serif-italic text-4xl font-bold tracking-tight">Dark Circles <br /> & Periorbital Edema</h3>
             </div>
             <ul className="space-y-10">
                <li className="flex gap-6">
                   <div className="w-10 h-10 border border-white/20 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                   </div>
                   <div className="space-y-2">
                       <label className="label-caps !text-white !text-[10px]">Cerebral Elevation</label>
                       <p className="text-[12px] opacity-70 italic leading-relaxed">Elevate the headrest during noctural cycles to mitigate fluid pooling in the inferior orbits.</p>
                   </div>
                </li>
                <li className="flex gap-6">
                   <div className="w-10 h-10 border border-white/20 flex items-center justify-center shrink-0">
                      <Moon className="w-4 h-4" />
                   </div>
                   <div className="space-y-2">
                       <label className="label-caps !text-white !text-[10px]">Alkaloid Topicals</label>
                       <p className="text-[12px] opacity-70 italic leading-relaxed">Prioritize serums with stabilized caffeine concentration to induce vascular constriction.</p>
                   </div>
                </li>
             </ul>
             <button className="w-full border border-white/40 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] hover:bg-white hover:text-brand-green transition-all">
                Full Protocol Analysis
             </button>
          </div>
        </div>
      </section>

      {/* Routine Highlight */}
      <section className="bg-brand-bg py-32 border-y border-brand-border">
         <div className="max-w-7xl mx-auto px-8 text-center space-y-20">
            <div className="space-y-6">
               <label className="label-caps">Methodology</label>
               <h2 className="serif-italic text-6xl lg:text-9xl font-bold text-brand-green leading-none tracking-tighter">The Ocular-Lift <br /> Protocol</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-brand-border border border-brand-border">
               {[
                 { t: 'Neutralize', d: 'Utilize lipid-based aqueous solutions to dissolve ocular pollutants without friction.' },
                 { s: '02', t: 'Lymphatic Activation', d: 'Rhythmic tapotement with the tertiary digit to facilitate orbital drainage.' },
                 { s: '03', t: 'Alkaloid Integration', d: 'Topical application of caffeine isolates for instantaneous vascular tone.' },
                 { s: '04', t: 'Peptide Occlusion', d: 'Seal with structural proteins to catalyze long-term collagen synthesis.' }
               ].map((step, i) => (
                 <div key={i} className="bg-white p-12 space-y-6 text-left">
                    <span className="serif-italic text-4xl font-bold text-brand-rose opacity-20">{String(i+1).padStart(2, '0')}</span>
                    <h4 className="label-caps text-brand-dark">{step.t}</h4>
                    <p className="text-[13px] text-brand-muted leading-relaxed font-medium italic">{step.d}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>
    </div>
  );
}
