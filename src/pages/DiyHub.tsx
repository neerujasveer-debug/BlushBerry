import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Trash2, Edit3, Sparkles, BookOpen, Clock, AlertTriangle } from 'lucide-react';
import { DIYRemedy } from '../types';
import { PRE_ADDED_REMEDIES } from '../data/beautyData';
import { cn } from '../lib/utils';

export default function DiyHub() {
  const [remedies, setRemedies] = useState<DIYRemedy[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRemedy, setEditingRemedy] = useState<DIYRemedy | null>(null);
  
  // Form State
  const [formData, setFormData] = useState<Partial<DIYRemedy>>({
    topic: '',
    title: '',
    category: 'skin',
    ingredients: [''],
    steps: [''],
    frequency: '',
    precautions: '',
    imageUrl: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('glowguide_diy');
    if (saved) {
      setRemedies([...PRE_ADDED_REMEDIES, ...JSON.parse(saved)]);
    } else {
      setRemedies(PRE_ADDED_REMEDIES);
    }
  }, []);

  const saveToLocal = (updatedList: DIYRemedy[]) => {
    const customOnly = updatedList.filter(r => r.isCustom);
    localStorage.setItem('glowguide_diy', JSON.stringify(customOnly));
  };

  const handleAddIngredient = () => {
    setFormData({ ...formData, ingredients: [...(formData.ingredients || []), ''] });
  };

  const handleAddStep = () => {
    setFormData({ ...formData, steps: [...(formData.steps || []), ''] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRemedy: DIYRemedy = {
      ...formData as DIYRemedy,
      id: editingRemedy ? editingRemedy.id : `diy-${Date.now()}`,
      isCustom: true
    };

    let updated;
    if (editingRemedy) {
      updated = remedies.map(r => r.id === editingRemedy.id ? newRemedy : r);
    } else {
      updated = [...remedies, newRemedy];
    }

    setRemedies(updated);
    saveToLocal(updated);
    handleClose();
  };

  const handleDelete = (id: string) => {
    const updated = remedies.filter(r => r.id !== id);
    setRemedies(updated);
    saveToLocal(updated);
  };

  const handleEdit = (remedy: DIYRemedy) => {
    setEditingRemedy(remedy);
    setFormData(remedy);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingRemedy(null);
    setFormData({ topic: '', title: '', category: 'skin', ingredients: [''], steps: [''], frequency: '', precautions: '', imageUrl: '' });
  };

  return (
    <div className="pt-32 pb-32 space-y-32">
      <div className="max-w-7xl mx-auto px-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 border-b border-brand-border pb-20">
          <div className="space-y-6 max-w-2xl">
            <label className="label-caps">Botanical Archives</label>
            <h1 className="serif-italic text-6xl lg:text-9xl font-bold text-brand-green tracking-tighter leading-[0.85]">Remedies <br /> Hub</h1>
            <p className="text-brand-muted text-[16px] leading-relaxed font-medium mt-8 italic">
              "Traditional wisdom meets clinical precision. A compendium of generational secrets and botanical formulations for self-administered care."
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-3 bg-brand-green text-white px-10 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] hover:bg-brand-green/90 transition-all shadow-2xl"
          >
            <Plus className="w-4 h-4" />
            Archive New Secret
          </button>
        </header>

        <div className="space-y-32 mt-32">
          <AnimatePresence>
            {remedies.map((remedy, idx) => (
              <motion.section
                layout
                key={remedy.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-16 relative"
              >
                {/* Index Number */}
                <div className="hidden lg:block lg:col-span-1">
                   <div className="sticky top-40 text-[10px] font-bold text-brand-rose tracking-widest leading-none rotate-90 origin-left mt-2 whitespace-nowrap">
                      REMEDY NO. {String(idx + 1).padStart(2, '0')}
                   </div>
                </div>

                {/* Content Side */}
                <div className="lg:col-span-7 space-y-12">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <label className="label-caps !text-brand-green">{remedy.topic}</label>
                      <span className="w-8 h-px bg-brand-border" />
                      <label className="label-caps !text-brand-muted">{remedy.category} Classification</label>
                    </div>
                    <h2 className="serif-italic text-5xl lg:text-7xl font-bold text-brand-dark tracking-tight">{remedy.title}</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-brand-border pt-12">
                    <div className="space-y-8">
                      <h4 className="label-caps flex items-center gap-2">
                        <BookOpen className="w-3 h-3 text-brand-green" /> Botanical Elements
                      </h4>
                      <ul className="space-y-4">
                        {remedy.ingredients.map((ing, i) => (
                          <li key={i} className="text-[14px] font-medium text-brand-muted flex items-center gap-3">
                             <div className="w-1 h-1 bg-brand-rose rounded-full" />
                             {ing}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-8">
                      <h4 className="label-caps flex items-center gap-2">
                        <Clock className="w-3 h-3 text-brand-green" /> Synthesis Protocol
                      </h4>
                      <ul className="space-y-6">
                         {remedy.steps.map((step, i) => (
                           <li key={i} className="flex gap-4 items-start text-[13px] leading-relaxed text-brand-muted italic">
                             <span className="text-[10px] font-bold text-brand-green shrink-0 mt-1">
                               {String(i+1).padStart(2, '0')}
                             </span>
                             {step}
                           </li>
                         ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-brand-bg p-8 border border-brand-border flex flex-col md:flex-row justify-between items-center gap-8">
                     <div className="space-y-2 text-center md:text-left">
                        <label className="label-caps !text-brand-muted opacity-50 scale-75 origin-left">Frequency of Delivery</label>
                        <p className="serif-italic text-2xl font-bold text-brand-green">{remedy.frequency}</p>
                     </div>
                     <div className="max-w-md bg-white p-4 border border-brand-border flex gap-4 text-[11px] font-medium text-brand-muted leading-relaxed italic">
                        <AlertTriangle className="w-4 h-4 text-brand-rose shrink-0" />
                        <p>{remedy.precautions}</p>
                     </div>
                  </div>

                  {remedy.isCustom && (
                    <div className="flex gap-4 pt-8">
                      <button onClick={() => handleEdit(remedy)} className="label-caps !text-brand-green hover:underline flex items-center gap-2">
                        <Edit3 className="w-3 h-3" /> Edit Archive
                      </button>
                      <button onClick={() => handleDelete(remedy.id)} className="label-caps !text-brand-rose hover:underline flex items-center gap-2">
                        <Trash2 className="w-3 h-3" /> Purge Record
                      </button>
                    </div>
                  )}
                </div>

                {/* Visual Side */}
                <div className="lg:col-span-4 space-y-8">
                   <div className="aspect-[3/4] bg-white border border-brand-border p-4 shadow-2xl skew-y-1 hover:skew-y-0 transition-transform duration-700">
                      <img 
                        src={remedy.imageUrl || "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&q=80&w=600"} 
                        alt={remedy.title} 
                        className="w-full h-full object-cover grayscale-[0.3]"
                      />
                   </div>
                   <div className="p-8 border-l border-brand-border space-y-4">
                      <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-muted">Laboratory Note</p>
                      <p className="text-[12px] leading-relaxed text-brand-muted font-medium italic">
                         Ensuring correct molecular concentration of ingredients is crucial for maximizing clinical benefit. Observe skin reaction during first integration.
                      </p>
                   </div>
                </div>
              </motion.section>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Tool - Redesigned Archive Form */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 md:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="absolute inset-0 bg-brand-dark/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="relative bg-white w-full max-w-4xl shadow-2xl p-12 lg:p-20 max-h-[90vh] overflow-y-auto border border-white/20"
            >
              <button onClick={handleClose} className="absolute top-10 right-10 p-2 hover:bg-brand-bg rounded-md transition-colors text-brand-muted">
                <X className="w-6 h-6" />
              </button>
              
              <div className="space-y-4 mb-16">
                 <label className="label-caps">Documentation Entry</label>
                 <h2 className="serif-italic text-5xl lg:text-7xl font-bold text-brand-green tracking-tighter">
                   {editingRemedy ? 'Revise Archive' : 'New Manuscript'}
                 </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                   <div className="space-y-8">
                      <div className="space-y-3">
                        <label className="label-caps text-brand-muted">Primary Topic</label>
                        <input
                          required
                          value={formData.topic}
                          onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                          className="w-full bg-brand-bg px-6 py-5 border-b border-brand-border focus:border-brand-green outline-none font-medium italic transition-all"
                          placeholder="e.g. Epidermal Clarity"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="label-caps text-brand-muted">Manuscript Title</label>
                        <input
                          required
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          className="w-full bg-brand-bg px-6 py-5 border-b border-brand-border focus:border-brand-green outline-none font-bold text-lg transition-all"
                          placeholder="e.g. Organic Honey Compendium"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="label-caps text-brand-muted">Classification</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                          className="w-full bg-brand-bg px-6 py-5 border-b border-brand-border appearance-none outline-none font-bold uppercase tracking-widest text-[11px]"
                        >
                          <option value="skin">Skin Focus</option>
                          <option value="hair">Hair Focus</option>
                          <option value="body">Body Focus</option>
                          <option value="eyes">Eye Focus</option>
                        </select>
                      </div>
                      <div className="space-y-3">
                        <label className="label-caps text-brand-muted">Visual URL (Unsplash/Img)</label>
                        <input
                          value={formData.imageUrl}
                          onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                          className="w-full bg-brand-bg px-6 py-5 border-b border-brand-border focus:border-brand-green outline-none text-[12px] font-mono transition-all"
                          placeholder="https://..."
                        />
                      </div>
                   </div>

                   <div className="space-y-12">
                      <div className="space-y-6">
                        <label className="label-caps text-brand-muted">Botanical Elements</label>
                        <div className="space-y-3">
                          {formData.ingredients?.map((ing, idx) => (
                            <input
                              key={idx}
                              required
                              value={ing}
                              onChange={(e) => {
                                const newIngs = [...(formData.ingredients || [])];
                                newIngs[idx] = e.target.value;
                                setFormData({ ...formData, ingredients: newIngs });
                              }}
                              className="w-full bg-white px-4 py-3 border-l-2 border-brand-border focus:border-brand-rose outline-none text-[13px] font-medium"
                              placeholder={`Element ${idx + 1}`}
                            />
                          ))}
                        </div>
                        <button type="button" onClick={handleAddIngredient} className="label-caps !text-brand-rose text-[10px]">+ Integrate Element</button>
                      </div>

                      <div className="space-y-6">
                        <label className="label-caps text-brand-muted">Operational Protocol</label>
                        <div className="space-y-3">
                          {formData.steps?.map((step, idx) => (
                            <textarea
                              key={idx}
                              required
                              value={step}
                              onChange={(e) => {
                                const newSteps = [...(formData.steps || [])];
                                newSteps[idx] = e.target.value;
                                setFormData({ ...formData, steps: newSteps });
                              }}
                              className="w-full bg-white px-4 py-3 border-l-2 border-brand-border focus:border-brand-green outline-none text-[13px] font-medium italic min-h-[60px]"
                              placeholder={`Step ${idx + 1}`}
                            />
                          ))}
                        </div>
                        <button type="button" onClick={handleAddStep} className="label-caps !text-brand-green text-[10px]">+ Append Step</button>
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-brand-border pt-12">
                   <div className="space-y-3">
                      <label className="label-caps text-brand-muted">Delivery Frequency</label>
                      <input
                        required
                        value={formData.frequency}
                        onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                        className="w-full bg-brand-bg px-6 py-5 border-b border-brand-border outline-none font-bold italic"
                        placeholder="e.g. 14 Day Interval"
                      />
                   </div>
                   <div className="space-y-3">
                      <label className="label-caps text-brand-muted">Clinical Precautions</label>
                      <textarea
                        required
                        value={formData.precautions}
                        onChange={(e) => setFormData({ ...formData, precautions: e.target.value })}
                        className="w-full bg-brand-bg p-6 border-b border-brand-border focus:border-brand-rose outline-none text-[12px] font-medium leading-relaxed"
                        placeholder="Contraindications, allergens, test-patch instructions..."
                      />
                   </div>
                </div>

                <button type="submit" className="w-full bg-brand-green text-white py-8 rounded font-bold text-[11px] uppercase tracking-[0.3em] hover:bg-brand-dark transition-all shadow-2xl">
                  {editingRemedy ? 'Synchronize Record' : 'Authorize Archive Entry'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
