import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Leaf, BrainCircuit, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function Home() {
  const categories = [
    { name: 'Skincare', icon: <Sparkles />, color: 'bg-white', href: '/skincare', image: 'https://images.unsplash.com/photo-1590439474864-192d70c695e5?auto=format&fit=crop&q=80&w=400' },
    { name: 'Haircare', icon: <Leaf />, color: 'bg-white', href: '/haircare', image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=400' },
    { name: 'Body Care', icon: <Droplets />, color: 'bg-white', href: '/bodycare', image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400' },
    { name: 'Wellness', icon: <BrainCircuit />, color: 'bg-white', href: '/health', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden pt-20 border-b border-brand-border">
        <div className="absolute top-0 right-0 w-1/3 h-2/3 bg-white -mr-20 -mt-20 rounded-bl-[10rem] border-l border-b border-brand-border -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-10"
          >
            <div className="label-caps inline-flex items-center gap-2 bg-white px-4 py-2 border border-brand-border rounded">
              <ShieldCheck className="w-3 h-3 text-brand-green" />
              Scientific Compendium
            </div>
            <h1 className="serif-italic text-6xl lg:text-9xl font-bold leading-[0.9] text-brand-green tracking-tighter">
              The Science of <br />
              Personal <span className="text-brand-rose">Aesthetics.</span>
            </h1>
            <p className="text-[16px] text-brand-muted max-w-lg leading-relaxed font-medium">
              A meticulously curated encyclopedia of dermatological research, botanical remedies, and daily protocols for the discernment of holistic self-care.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/routine-planner" className="bg-brand-green text-white px-10 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] hover:bg-brand-green/90 transition-all flex items-center gap-4">
                Design Your Protocol
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/skincare" className="border border-brand-green text-brand-green px-10 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] hover:bg-white transition-all">
                Clinical Library
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5 relative hidden lg:block"
          >
            <div className="relative z-10 w-full aspect-[4/5] bg-white p-4 border border-brand-border shadow-2xl rotate-2">
              <img
                src="./img/beauty.jpg"
                alt="Beauty & Wellness"
                className="w-full h-full object-cover grayscale-[0.2]"
              />
              <div className="absolute -bottom-4 -left-4 bg-white p-4 border border-brand-border -rotate-3">
                 <p className="label-caps mb-1">Issue No. 01</p>
                 <p className="serif-italic text-sm">Dermal Integrity</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Philosophy Section */}
      <section className="bg-brand-bg py-48 border-y border-brand-border">
         <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
               <div className="aspect-[3/4] border border-brand-border p-6 bg-white shadow-2xl skew-y-1">
                  <img src="./img/philosophy.webp" className="w-full h-full object-cover grayscale-[0.2]" alt="The Philosophy" />
               </div>
            </div>
            <div className="lg:col-span-7 space-y-12 order-1 lg:order-2">
               <div className="space-y-6">
                  <label className="label-caps">Corporate Doctrine</label>
                  <h2 className="serif-italic text-6xl lg:text-9xl font-bold text-brand-green leading-[0.85] tracking-tighter italic">The Sanctity <br /> of Small <span className="text-brand-rose">Habits.</span></h2>
               </div>
               <p className="text-[18px] text-brand-muted max-w-2xl leading-relaxed font-medium italic">
                  "We believe that aesthetic refinement is not the result of singular intervention, but the cumulative effect of disciplined, scientifically-informed daily rituals. Every compound, every temperature, every motion matters."
               </p>
               <div className="grid grid-cols-2 gap-12 pt-12 border-t border-brand-border">
                  <div className="space-y-4">
                     <h4 className="label-caps !text-brand-green">Purity First</h4>
                     <p className="text-[13px] text-brand-muted leading-relaxed font-medium">Sourcing botanical isolates with zero synthetic contamination for absolute dermal safety.</p>
                  </div>
                  <div className="space-y-4">
                     <h4 className="label-caps !text-brand-rose">Precision Always</h4>
                     <p className="text-[13px] text-brand-muted leading-relaxed font-medium">Calibrating formulas to the precise pH balance of various anatomical regions.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="space-y-4">
             <label className="label-caps">Departmental Index</label>
             <h2 className="serif-italic text-5xl font-bold tracking-tight">Anatomical Focus</h2>
          </div>
          <Link to="/skincare" className="text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 group text-brand-green pb-2 border-b border-brand-green/20">
            View Complete Index
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                to={cat.href}
                className={cn(
                  "block group p-8 bg-white border border-brand-border transition-all hover:bg-brand-bg relative overflow-hidden",
                )}
              >
                <div className="relative z-10">
                  <div className="w-10 h-10 border border-brand-border flex items-center justify-center mb-10 text-brand-muted group-hover:bg-brand-rose group-hover:text-white transition-all">
                    {cat.icon}
                  </div>
                  <h3 className="serif-italic text-4xl font-bold mb-4">{cat.name}</h3>
                  <p className="text-[12px] text-brand-muted mb-10 leading-relaxed font-medium max-w-[200px]">Curated research and botanical formulations specifically for {cat.name.toLowerCase()}.</p>
                  <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted group-hover:text-brand-green">
                    Enter Department <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-1/2 h-full -mr-8 opacity-10 group-hover:opacity-20 transition-opacity grayscale">
                  <img src={cat.image} className="w-full h-full object-cover" alt={cat.name} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Routine Spotlight */}
      <section className="bg-brand-green text-white py-32 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-10">
            <label className="label-caps !text-white/60">Clinical Protocol 01</label>
            <h2 className="serif-italic text-6xl lg:text-8xl font-bold tracking-tighter leading-none">The Morning <br /> Dermal Shield</h2>
            <p className="text-[16px] text-white/70 leading-relaxed font-medium max-w-xl italic">
              "Optimal protection begins with an intact skin barrier. This protocol emphasizes moisture retention and antioxidant integration prior to environmental exposure."
            </p>
            <ul className="grid grid-cols-2 gap-y-4">
              {['Non-Stripping Cleansing', 'Hydrating Foundations', 'SPF Integration', 'Barrier Fortification'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-widest text-white/80">
                  <span className="w-1 h-1 bg-brand-rose rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/skincare" className="inline-block border border-white/40 text-white px-10 py-5 rounded text-[11px] uppercase font-bold tracking-[0.2em] hover:bg-white hover:text-brand-green transition-all">
              Examine Full Protocol
            </Link>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
               <div className="aspect-[3/4] border border-white/20 p-2">
                <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
              </div>
               <div className="aspect-square border border-white/20 p-2">
                <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="space-y-4">
               <div className="aspect-square border border-white/20 p-2">
                <img src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
              </div>
               <div className="aspect-[3/4] border border-white/20 p-2">
                <img src="https://images.unsplash.com/photo-1552046122-03184de85e08?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
