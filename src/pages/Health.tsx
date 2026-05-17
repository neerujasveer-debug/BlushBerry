import { motion } from 'motion/react';
import { Apple, Salad, GlassWater, Dumbbell, ShieldCheck, Heart, Info, ArrowRight } from 'lucide-react';
import { DIET_PLANS, WELLNESS_GUIDE } from '../data/healthData';

export default function Health() {
  return (
    <div className="pt-32 pb-32 space-y-32 text-brand-dark">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-8 space-y-10">
          <label className="label-caps">Department of Nutritional Science</label>
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="serif-italic text-6xl lg:text-9xl font-bold text-brand-green tracking-tighter leading-[0.85]"
          >
            Somatic <br /> <span className="text-brand-rose">Vitality.</span>
          </motion.h1>
          <p className="text-brand-muted max-w-2xl text-[16px] leading-relaxed font-medium italic">
            "Beauty is a secondary manifestation of internal biological harmony. We prioritize nutrient density and metabolic optimization as the primary catalysts for dermal radiance."
          </p>
        </div>
        <div className="lg:col-span-4 hidden lg:block">
           <div className="aspect-[4/5] bg-brand-bg border border-brand-border p-5 shadow-2xl skew-x-1">
              <img 
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=600" 
                className="w-full h-full object-cover"
                alt="Health & Wellness"
              />
           </div>
        </div>
      </section>

      {/* Visual Interlude */}
      <section className="max-w-7xl mx-auto px-8 grid grid-cols-3 gap-4 h-[300px]">
         <div className="bg-brand-bg border border-brand-border overflow-hidden">
            <img src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale" />
         </div>
         <div className="bg-brand-bg border border-brand-border overflow-hidden mt-8">
            <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
         </div>
         <div className="bg-brand-bg border border-brand-border overflow-hidden -mt-4">
            <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover grayscale" />
         </div>
      </section>

      {/* Diet Plans */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="space-y-4 mb-20 text-center">
          <label className="label-caps">The Nutritional Codex</label>
          <h2 className="serif-italic text-5xl font-bold tracking-tight">Metabolic Regimens</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-brand-border border border-brand-border">
          {DIET_PLANS.map((plan) => (
            <motion.div
              key={plan.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-16 space-y-12 group hover:bg-brand-bg transition-colors"
            >
              <div className="flex items-center justify-between border-b border-brand-border pb-10">
                 <div className="space-y-2">
                   <label className="label-caps !text-brand-muted opacity-50 block scale-75 origin-left">Nutritional Protocol</label>
                   <h3 className="serif-italic text-4xl font-bold text-brand-green group-hover:text-brand-rose transition-colors">Target: {plan.category}</h3>
                 </div>
                 <div className="w-12 h-12 border border-brand-border flex items-center justify-center text-brand-muted group-hover:bg-brand-green group-hover:text-white transition-all">
                   <Apple className="w-5 h-5" />
                 </div>
              </div>

              <div className="space-y-12">
                <div>
                   <label className="label-caps mb-6 block scale-75 origin-left">Key Superfoods</label>
                   <div className="flex flex-wrap gap-4">
                      {plan.foods.map(f => (
                        <span key={f} className="text-[11px] font-bold uppercase tracking-widest text-brand-dark px-4 py-2 bg-brand-bg border border-brand-border group-hover:bg-white">{f}</span>
                      ))}
                   </div>
                </div>
                <div>
                   <label className="label-caps mb-4 block scale-75 origin-left">Physiological Benefits</label>
                   <p className="text-[14px] text-brand-muted leading-relaxed font-medium italic opacity-80">"{plan.benefits}"</p>
                </div>
                <div className="space-y-6">
                   <label className="label-caps mb-4 block scale-75 origin-left">Nocturnal & Diurnal Cycle</label>
                   <div className="grid grid-cols-1 gap-4">
                     {plan.samplePlan.map((s, i) => (
                       <div key={i} className="flex gap-6 p-6 bg-brand-bg border border-brand-border group-hover:bg-white text-[12px] font-medium text-brand-muted italic">
                         <span className="text-brand-rose font-bold not-italic">0{i+1}</span>
                         {s}
                       </div>
                     ))}
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Wellness Habits */}
      <section className="bg-brand-dark text-white py-32 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          <div className="lg:col-span-12 space-y-20">
            <div className="space-y-6 max-w-3xl">
              <label className="label-caps !text-white/40">Habitual Mastery</label>
              <h2 className="serif-italic text-6xl lg:text-9xl font-bold leading-none tracking-tighter italic">Anthropometric <br /> <span className="text-brand-rose">Optimization.</span></h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
               {/* Weight Management Grid */}
               <div className="space-y-12">
                  <div className="space-y-4">
                     <h3 className="serif-italic text-4xl font-bold flex items-center gap-6">
                        <Dumbbell className="w-8 h-8 text-brand-rose" /> Protocol: Deficit 
                     </h3>
                     <p className="text-[14px] opacity-60 leading-relaxed font-medium italic">Targeted metabolic acceleration via thermogenic integration and caloric restriction.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="p-10 border border-white/10 bg-white/5 space-y-6">
                       <label className="label-caps !text-brand-rose !text-[10px]">Clinical Directives</label>
                       <ul className="text-[13px] space-y-3 opacity-70 italic font-medium">
                         {WELLNESS_GUIDE.weightLoss.tips.map(t => <li key={t} className="before:content-['—'] before:mr-2">{t}</li>)}
                       </ul>
                    </div>
                    <div className="p-10 border border-white/10 bg-white/5 space-y-6">
                       <label className="label-caps !text-brand-green !text-[10px]">Somatic Rituals</label>
                       <ul className="text-[13px] space-y-3 opacity-70 italic font-medium">
                         {WELLNESS_GUIDE.weightLoss.habits.map(h => <li key={h} className="before:content-['—'] before:mr-2">{h}</li>)}
                       </ul>
                    </div>
                  </div>
               </div>

               <div className="space-y-12">
                  <div className="space-y-4">
                     <h3 className="serif-italic text-4xl font-bold flex items-center gap-6">
                        <ShieldCheck className="w-8 h-8 text-brand-green" /> Protocol: Surplus
                     </h3>
                     <p className="text-[14px] opacity-60 leading-relaxed font-medium italic">Hypertrophic catalyst integration via nutrient-dense caloric supplementation.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="p-10 border border-white/10 bg-white/5 space-y-6">
                       <label className="label-caps !text-brand-rose !text-[10px]">Clinical Directives</label>
                       <ul className="text-[13px] space-y-3 opacity-70 italic font-medium">
                         {WELLNESS_GUIDE.weightGain.tips.map(t => <li key={t} className="before:content-['—'] before:mr-2">{t}</li>)}
                       </ul>
                    </div>
                    <div className="p-10 border border-white/10 bg-white/5 space-y-6">
                       <label className="label-caps !text-brand-green !text-[10px]">Somatic Rituals</label>
                       <ul className="text-[13px] space-y-3 opacity-70 italic font-medium">
                         {WELLNESS_GUIDE.weightGain.habits.map(h => <li key={h} className="before:content-['—'] before:mr-2">{h}</li>)}
                       </ul>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hydration Focus */}
      <section className="max-w-7xl mx-auto px-8">
         <div className="bg-brand-bg border border-brand-border grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <div className="lg:col-span-5 aspect-square lg:aspect-auto">
               <img src="https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale-[0.3]" alt="Hydration" />
            </div>
            <div className="lg:col-span-7 p-20 flex flex-col justify-center space-y-12">
               <div className="space-y-4">
                  <label className="label-caps">Molecular Focus</label>
                  <h2 className="serif-italic text-6xl font-bold text-brand-green leading-tight tracking-tight">The Aqueous <br /> Standard</h2>
               </div>
               <p className="text-[16px] text-brand-muted leading-relaxed font-medium italic">
                  "Hydration is the bedrock of cellular structural integrity. We mandate a minimum intake of 3000ml of filtered aqueous solution daily to maintain perivascular efficiency and somatic cleansing."
               </p>
               <div className="grid grid-cols-3 gap-12 pt-10 border-t border-brand-border">
                  <div className="space-y-2">
                     <span className="serif-italic text-5xl font-bold text-brand-rose block">08</span>
                     <span className="label-caps !text-[9px] opacity-40">Nocturnal Rest</span>
                  </div>
                  <div className="space-y-2">
                     <span className="serif-italic text-5xl font-bold text-brand-green block">03L</span>
                     <span className="label-caps !text-[9px] opacity-40">Diurnal Intake</span>
                  </div>
                  <div className="space-y-2">
                     <span className="serif-italic text-5xl font-bold text-brand-muted block">20m</span>
                     <span className="label-caps !text-[9px] opacity-40">Mobility Ritual</span>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
