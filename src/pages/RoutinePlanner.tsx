import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Sun, Moon, ArrowRight, CheckCircle2, RefreshCw, Calendar, Heart } from 'lucide-react';
import { SKIN_TYPES } from '../data/beautyData';
import { HAIR_TYPES } from '../data/haircareData';
import { cn } from '../lib/utils';

export default function RoutinePlanner() {
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState<{
    skin: string;
    hair: string;
    focus: string[];
  }>({
    skin: SKIN_TYPES[0].type,
    hair: HAIR_TYPES[0],
    focus: []
  });

  const [generatedRoutine, setGeneratedRoutine] = useState<any>(null);

  const FOCUS_AREAS = [
    'Anti-Aging', 'Acne Treatment', 'Blemish Control', 'Hydration Boost', 
    'Scalp Health', 'Body Glow', 'Sun Protection', 'Eye Fatigue'
  ];

  const handleGenerate = () => {
    const skinData = SKIN_TYPES.find(t => t.type === selection.skin);
    
    setGeneratedRoutine({
      morning: [
        ...(skinData?.routine.morning || []),
        "Scalp serum application",
        "Full body hydration with lightweight lotion",
        "Drink 500ml water before coffee"
      ],
      night: [
        ...(skinData?.routine.night || []),
        "Weekly hair oiling (as needed)",
        "Gentle eye massage with cold cream",
        "Stretching for posture"
      ]
    });
    setStep(4);
  };

  const toggleFocus = (area: string) => {
    setSelection(prev => ({
      ...prev,
      focus: prev.focus.includes(area) 
        ? prev.focus.filter(f => f !== area)
        : [...prev.focus, area]
    }));
  };

  return (
    <div className="pt-32 pb-32 min-h-screen flex flex-col items-center">
      <div className="max-w-4xl w-full px-8 text-center space-y-16">
        <header className="space-y-6">
          <label className="label-caps inline-flex items-center gap-2 px-4 py-2 border border-brand-border rounded">
            <Calendar className="w-3 h-3 text-brand-green" />
            Protocol Synthesis
          </label>
          <h1 className="serif-italic text-6xl lg:text-8xl font-bold text-brand-green tracking-tighter">Bespoke Rituals</h1>
          <p className="text-brand-muted max-w-xl mx-auto text-[16px] font-medium leading-relaxed italic">
            "Every biological signature requires a commensurate protocol. Define your parameters to synthesize your personal compendium."
          </p>
        </header>

        <div className="bg-white border border-brand-border p-12 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-12"
              >
                <div className="space-y-2">
                  <label className="label-caps">Step 01</label>
                  <h3 className="serif-italic text-4xl font-bold tracking-tight">Select Dermal Classification</h3>
                </div>
                <div className="grid grid-cols-2 gap-px bg-brand-border border border-brand-border">
                  {SKIN_TYPES.map(t => (
                    <button
                      key={t.type}
                      onClick={() => setSelection({ ...selection, skin: t.type })}
                      className={cn(
                        "p-10 transition-all text-[11px] uppercase font-bold tracking-widest",
                        selection.skin === t.type 
                          ? "bg-brand-green text-white"
                          : "bg-white text-brand-muted hover:bg-brand-bg"
                      )}
                    >
                      {t.type} Skin
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep(2)} className="bg-brand-green text-white px-12 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] hover:bg-brand-green/90 transition-all flex items-center gap-4 mx-auto">
                  Continue To Morphology <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-12"
              >
                <div className="space-y-2">
                  <label className="label-caps">Step 02</label>
                  <h3 className="serif-italic text-4xl font-bold tracking-tight">Hair Follicle Analysis</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-brand-border border border-brand-border">
                  {HAIR_TYPES.map(t => (
                    <button
                      key={t}
                      onClick={() => setSelection({ ...selection, hair: t })}
                      className={cn(
                        "p-8 transition-all text-[10px] font-bold uppercase tracking-widest",
                        selection.hair === t
                          ? "bg-brand-green text-white"
                          : "bg-white text-brand-muted hover:bg-brand-bg"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4 justify-center items-center">
                   <button onClick={() => setStep(1)} className="label-caps !text-brand-muted hover:text-brand-dark px-8">Back</button>
                   <button onClick={() => setStep(3)} className="bg-brand-green text-white px-12 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] hover:bg-brand-green/90 transition-all flex items-center gap-4">
                     Continue To Objectives <ArrowRight className="w-4 h-4" />
                   </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="space-y-12"
              >
                <div className="space-y-2">
                  <label className="label-caps">Step 03</label>
                  <h3 className="serif-italic text-4xl font-bold tracking-tight">Define Clinical Objectives</h3>
                </div>
                <div className="grid grid-cols-2 gap-px bg-brand-border border border-brand-border">
                  {FOCUS_AREAS.map(area => (
                    <button
                      key={area}
                      onClick={() => toggleFocus(area)}
                      className={cn(
                        "p-6 transition-all text-[10px] font-bold uppercase tracking-[0.15em]",
                        selection.focus.includes(area)
                          ? "bg-brand-green text-white"
                          : "bg-white text-brand-muted hover:bg-brand-bg"
                      )}
                    >
                      {area}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4 justify-center items-center">
                   <button onClick={() => setStep(2)} className="label-caps !text-brand-muted hover:text-brand-dark px-8">Back</button>
                   <button onClick={handleGenerate} className="bg-brand-green text-white px-12 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] hover:bg-brand-green/90 transition-all flex items-center gap-4">
                     Synthesize Protocol <Sparkles className="w-4 h-4" />
                   </button>
                </div>
              </motion.div>
            )}

            {step === 4 && generatedRoutine && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-16"
              >
                <div className="flex flex-col items-center gap-6">
                   <div className="w-16 h-16 border border-brand-green flex items-center justify-center text-brand-green bg-white">
                      <Heart className="w-6 h-6" />
                   </div>
                   <h3 className="serif-italic text-5xl font-bold tracking-tight">Glow Protocol 01</h3>
                   <div className="flex gap-8">
                     <p className="label-caps !text-brand-muted">{selection.skin} Skin</p>
                     <p className="label-caps !text-brand-muted">{selection.hair} Hair</p>
                     <p className="label-caps !text-brand-muted">{selection.focus.length} Targets</p>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-brand-border border border-brand-border text-left">
                   <div className="bg-white p-12 space-y-10">
                      <h4 className="serif-italic text-4xl font-bold flex items-center gap-4 text-brand-green">
                        <Sun className="w-5 h-5" /> Diurnal
                      </h4>
                      <ul className="space-y-6">
                         {generatedRoutine.morning.map((step: string, i: number) => (
                           <li key={i} className="flex gap-5 items-start text-[13px] font-medium text-brand-muted">
                             <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                             {step}
                           </li>
                         ))}
                      </ul>
                   </div>
                   <div className="bg-brand-green p-12 text-white space-y-10">
                      <h4 className="serif-italic text-4xl font-bold flex items-center gap-4 text-brand-rose">
                        <Moon className="w-5 h-5" /> Nocturnal
                      </h4>
                      <ul className="space-y-6">
                         {generatedRoutine.night.map((step: string, i: number) => (
                           <li key={i} className="flex gap-5 items-start text-[13px] font-medium opacity-80 italic">
                             <CheckCircle2 className="w-4 h-4 text-brand-rose shrink-0 mt-0.5" />
                             "{step}"
                           </li>
                         ))}
                      </ul>
                   </div>
                </div>

                <div className="flex gap-8 justify-center items-center">
                   <button onClick={() => setStep(1)} className="flex items-center gap-2 label-caps !text-brand-muted hover:text-brand-dark transition-colors">
                     <RefreshCw className="w-3 h-3" /> Re-Initialize
                   </button>
                   <button className="bg-brand-green text-white px-10 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] shadow-2xl">
                      Export to Compendium
                   </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
