import { Sparkles, Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-brand-border py-16 px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="serif-italic text-2xl tracking-tighter text-brand-green">BlushBerry</span>
          </div>
          <p className="text-[12px] leading-relaxed text-brand-muted">
            The definitive compendium for holistic beauty. Expert research, natural compounds, and personalized protocols for the modern aesthetic.
          </p>
          <div className="flex gap-4 text-brand-muted">
            <Instagram className="w-4 h-4 cursor-pointer hover:text-brand-green transition-colors" />
            <Facebook className="w-4 h-4 cursor-pointer hover:text-brand-green transition-colors" />
            <Twitter className="w-4 h-4 cursor-pointer hover:text-brand-green transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="label-caps mb-6">Categories</h4>
          <ul className="space-y-4 text-[12px] font-medium text-brand-muted">
            <li><Link to="/skincare" className="hover:text-brand-green transition-colors">Skincare</Link></li>
            <li><Link to="/haircare" className="hover:text-brand-green transition-colors">Haircare</Link></li>
            <li><Link to="/bodycare" className="hover:text-brand-green transition-colors">Body Care</Link></li>
            <li><Link to="/eyecare" className="hover:text-brand-green transition-colors">Eye Care</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="label-caps mb-6">Quick Links</h4>
          <ul className="space-y-4 text-[12px] font-medium text-brand-muted">
            <li><Link to="/diy-remedies" className="hover:text-brand-green transition-colors">DIY Remedies Hub</Link></li>
            <li><Link to="/routine-planner" className="hover:text-brand-green transition-colors">Routine Planner</Link></li>
            <li><Link to="/health" className="hover:text-brand-green transition-colors">Nutrition Guide</Link></li>
            <li><Link to="/fitness" className="hover:text-brand-green transition-colors">Wellness Protocols</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="label-caps">Newsletter</h4>
          <p className="text-[12px] text-brand-muted">Join our clinical insights mailing list.</p>
          <div className="flex bg-brand-bg p-1 border border-brand-border rounded">
            <input
              type="email"
              placeholder="Email address"
              className="bg-transparent border-none text-[11px] px-3 focus:ring-0 w-full outline-none"
            />
            <button className="bg-brand-green text-white p-2 rounded hover:bg-brand-green/90 transition-colors">
              <Mail className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-brand-muted font-bold tracking-widest">
        <p>© {new Date().getFullYear()} AURUM COMPENDIUM. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8 uppercase">
          <a href="#" className="hover:text-brand-green transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-green transition-colors">Medical Disclaimer</a>
        </div>
      </div>
    </footer>
  );
}
