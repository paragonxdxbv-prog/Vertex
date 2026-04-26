import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 p-4 flex items-center justify-between border-b border-white/10 bg-brand-black/5 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="crosshair scale-75" />
        <span className="text-lg font-black tracking-tighter italic font-display">VERTEX STUDIO</span>
      </div>

      <div className="hidden md:flex items-center gap-6 text-[9px] font-bold uppercase tracking-[0.2em] opacity-60">
        {['Work', 'Services', 'About', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-brand-orange hover:opacity-100 transition-all"
          >
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden md:block px-4 py-1.5 bg-brand-orange text-brand-black text-[9px] font-bold uppercase tracking-widest hover:bg-white transition-colors">
          Hire Us
        </button>
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="text-brand-orange w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-brand-black border-b border-white/10 p-8 md:hidden"
        >
            <div className="flex flex-col gap-6 items-center uppercase font-bold tracking-widest text-sm">
                {['Work', 'Services', 'About', 'Contact'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)}>
                        {item}
                    </a>
                ))}
                <button className="w-full px-6 py-4 bg-brand-orange text-brand-black text-xs font-bold uppercase tracking-widest">
                    Hire Us
                </button>
            </div>
        </motion.div>
      )}
    </nav>
  );
}
