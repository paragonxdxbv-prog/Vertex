import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useEffect, useState, useRef } from 'react';
import { 
  Box, 
  Layers, 
  Zap, 
  Activity, 
  Building2, 
  Gem,
  Instagram,
  Twitter,
  Linkedin,
  Github
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- SERVICES ---
export function Services() {
  const services = [
    { title: "3D Product Visualization", desc: "Your product. Perfected in 3D.", icon: <Box className="w-4 h-4" /> },
    { title: "Motion Graphics", desc: "Animations that stop scrolling.", icon: <Layers className="w-4 h-4" /> },
    { title: "Visual Effects", desc: "Reality enhanced.", icon: <Zap className="w-4 h-4" /> },
    { title: "Brand Animation", desc: "Logos that move. Brands that live.", icon: <Activity className="w-4 h-4" /> },
    { title: "Architectural Viz", desc: "Buildings before they're built.", icon: <Building2 className="w-4 h-4" /> },
    { title: "NFT & Digital Art", desc: "Art without limits.", icon: <Gem className="w-4 h-4" /> },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section id="services" className="py-10 px-3 border-x-[4px] border-brand-darkorange bg-brand-black">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-3">
          <motion.div initial={{ width: 0 }} whileInView={{ width: 'auto' }} viewport={{ once:true, amount: 0.1 }} className="overflow-hidden">
            <p className="text-brand-orange text-[7px] tracking-[0.3em] uppercase font-bold mb-2">Our Expertise</p>
            <h2 className="text-2xl md:text-3xl font-black italic tracking-tighter uppercase font-display">Forging Digital<br />Masterpieces</h2>
          </motion.div>
          <p className="max-w-xs text-[10px] opacity-50 uppercase tracking-widest font-bold leading-relaxed">
            We blend technical precision with artistic vision to create visuals that defy expectation.
          </p>
        </div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {services.map((item, i) => (
            <motion.div
              variants={itemVariants}
              key={i}
              className="group p-4 border border-white/5 bg-white/[0.015] card-premium cursor-pointer"
            >
              <div className="mb-2 text-brand-orange">
                {item.icon}
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-1">{item.title}</h3>
              <p className="text-[9px] opacity-50 uppercase tracking-[0.1em] font-medium">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// --- WORK GRID ---
export function WorkGrid() {
  const projects = [
    { name: "PHANTOM", cat: "Luxury Watch Viz", img: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=400&auto=format&fit=crop" },
    { name: "ORBITAL", cat: "Space Brand Motion", img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=400&auto=format&fit=crop" },
    { name: "NEXUS", cat: "Abstract Logo Animation", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop" },
    { name: "TERRA", cat: "Architectural Viz", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=400&auto=format&fit=crop" },
    { name: "VOID", cat: "Abstract Art Series", img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=400&auto=format&fit=crop" },
    { name: "PULSE", cat: "Music Visualizer 3D", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&auto=format&fit=crop" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
  };

  return (
    <section id="work" className="py-10 px-3 border-x-[4px] border-brand-darkorange relative">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-8">
          <motion.div initial={{ width: 0 }} whileInView={{ width: 'auto' }} viewport={{ once:true, amount: 0.1 }} className="overflow-hidden">
            <p className="text-brand-orange text-[7px] tracking-[0.3em] uppercase font-bold mb-2">Case Studies</p>
            <h2 className="text-2xl md:text-3xl font-black italic tracking-tighter uppercase font-display">Selected Work</h2>
          </motion.div>
        </div>

        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once:true, amount: 0.1 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => (
            <motion.div
              variants={itemVariants}
              key={i}
              className="group relative cursor-pointer card-premium bg-brand-black"
            >
              <div className="h-32 w-full overflow-hidden bg-brand-darkorange border border-white/5">
                <img 
                  src={project.img} 
                  alt={project.name} 
                  loading="lazy"
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-700 ease-out"
                />
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold tracking-widest uppercase mb-1">{project.name}</h3>
                    <p className="text-[8px] opacity-40 uppercase tracking-[0.2em] font-bold">{project.cat}</p>
                  </div>
                  <button className="p-1.5 border border-white/20 transition-all">
                    <Zap className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// --- PROCESS ---
export function Process() {
  const steps = [
    { title: "CONCEPT", desc: "We map the vision before touching software.", id: "01" },
    { title: "MODEL", desc: "Every vertex placed with intention.", id: "02" },
    { title: "RENDER", desc: "Farm rendering. Cinema quality output.", id: "03" },
    { title: "DELIVER", desc: "Final files in any format you need.", id: "04" },
  ];

  return (
    <section className="py-16 px-4 border-x-[6px] border-brand-darkorange bg-brand-darkorange/30">
      <div className="max-w-5xl mx-auto">
        <p className="text-brand-orange text-[8px] tracking-[0.4em] uppercase font-bold mb-6 text-center">Pipeline</p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="text-3xl font-black italic tracking-tighter opacity-10 mb-3 font-display">{step.id}</div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-2 text-brand-orange">{step.title}</h3>
              <p className="text-[11px] opacity-60 font-medium leading-relaxed uppercase tracking-tighter">
                {step.desc}
              </p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-[15px] right-[-15px] w-6 h-[1px] bg-white/10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- ARSENAL ---
export function Arsenal() {
  const tools = [
    "Blender", "Cinema 4D", "Houdini", "After Effects", "Octane Render", "Substance Painter"
  ];

  return (
    <section className="py-16 px-4 border-x-[6px] border-brand-darkorange">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-brand-orange text-[8px] tracking-[0.4em] uppercase font-bold mb-6">Our Arsenal</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -3, scale: 1.05 }}
              className="px-6 py-4 border border-white/10 bg-white/5 uppercase font-bold tracking-widest text-[9px] hover:border-brand-orange hover:bg-brand-orange/5 transition-all cursor-default"
            >
              {tool}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- STATS ---
export function Stats() {
  const stats = [
    { label: "Projects Delivered", value: 500, suffix: "+" },
    { label: "Average Turnaround", value: 48, suffix: "h" },
    { label: "Max Resolution", value: 8, suffix: "K" },
    { label: "Stock Assets Used", value: 0, suffix: "" },
  ];

  return (
    <section className="py-16 px-4 border-x-[6px] border-brand-darkorange bg-brand-black border-y border-white/10">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, i) => (
            <div key={i}>
              <div className="text-3xl md:text-5xl font-black italic tracking-tighter mb-2 font-display flex justify-center items-baseline">
                <Counter end={stat.value} />
                <span className="text-brand-orange">{stat.suffix}</span>
              </div>
              <p className="text-[8px] uppercase tracking-[0.2em] font-bold opacity-40">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ end }: { end: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    gsap.fromTo(ref.current, 
      { innerText: 0 },
      { 
        innerText: end, 
        duration: 2, 
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
        },
        snap: { innerText: 1 },
        ease: "power2.out"
      }
    );
  }, [end]);

  return <span ref={ref}>0</span>;
}

// --- TESTIMONIALS ---
export function Testimonials() {
  const items = [
    { quote: "They take technical mastery and turn it into visual poetry. The best in the studio scene.", author: "Lead Art Director, Nike" },
    { quote: "Absolute wizards. Our product launch wouldn't have been the same without their 3D magic.", author: "Creative Director, Apple" },
    { quote: "Impossible was solved in 48 hours. The most efficient high-end team we've ever hired.", author: "VP of Design, Tesla" },
  ];

  return (
    <section className="py-16 px-4 border-x-[6px] border-brand-darkorange relative overflow-hidden">
        <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {items.map((item, i) => (
                    <div key={i} className="p-6 border border-brand-orange bg-brand-darkorange/20 relative group">
                        <div className="absolute -top-2 -left-2 text-brand-orange text-3xl font-black italic opacity-20">\"</div>
                        <p className="text-sm font-bold uppercase tracking-tighter leading-tight mb-4 italic">
                            \"{item.quote}\"
                        </p>
                        <p className="text-[8px] uppercase tracking-[0.3em] font-bold opacity-60 text-brand-orange">
                            — {item.author}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}

// --- CONTACT ---
export function Contact() {
  return (
    <section id="contact" className="py-16 px-4 border-x-[6px] border-brand-darkorange bg-brand-black border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <p className="text-brand-orange text-[8px] tracking-[0.4em] uppercase font-bold mb-3">Inquiry</p>
            <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase font-display leading-none mb-4">
              Start Your<br /><span className="text-brand-orange">Project</span>
            </h2>
            <p className="text-[11px] opacity-50 uppercase tracking-[0.15em] font-bold max-w-xs">
              We're currently taking on select projects for Q3/Q4 2026. Let's sculpt something impossible together.
            </p>
          </div>

          <form className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input type="text" placeholder="Name" className="w-full bg-white/5 border border-white/10 p-3 focus:border-brand-orange outline-none transition-all uppercase text-[8px] tracking-widest font-bold" />
              <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 p-3 focus:border-brand-orange outline-none transition-all uppercase text-[8px] tracking-widest font-bold" />
            </div>
            <textarea placeholder="Tell us about your vision" rows={4} className="w-full bg-white/5 border border-white/10 p-3 focus:border-brand-orange outline-none transition-all uppercase text-[8px] tracking-widest font-bold resize-none" />
            <button className="w-full py-4 bg-brand-orange text-brand-black text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white transition-all shadow-[0_0_20px_rgba(255,107,0,0.1)]">
              Send Transmission
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// --- FOOTER ---
export function Footer() {
  return (
    <footer className="pt-10 pb-5 px-4 border-x-[6px] border-brand-darkorange bg-brand-black border-t border-brand-orange">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
             <div className="flex items-center gap-2">
                <div className="crosshair scale-75" />
                <span className="text-xl font-black tracking-tighter italic font-display">VERTEX STUDIO</span>
             </div>
             <p className="text-[8px] uppercase tracking-widest opacity-40 mt-1">© 2026 London / Tokyo / NYC</p>
        </div>

        <div className="flex gap-4">
            <a href="#" className="p-1.5 border border-white/10 hover:border-brand-orange transition-all"><Instagram className="w-3 h-3" /></a>
            <a href="#" className="p-1.5 border border-white/10 hover:border-brand-orange transition-all"><Twitter className="w-3 h-3" /></a>
            <a href="#" className="p-1.5 border border-white/10 hover:border-brand-orange transition-all"><Linkedin className="w-3 h-3" /></a>
            <a href="#" className="p-1.5 border border-white/10 hover:border-brand-orange transition-all"><Github className="w-3 h-3" /></a>
        </div>
        
        <div className="text-center md:text-right">
             <p className="text-[8px] uppercase tracking-[0.15em] font-bold mb-2">Sculpting since 2018</p>
             <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="text-brand-orange text-[8px] font-bold uppercase tracking-widest hover:text-white">Back to Top ↑</button>
        </div>
      </div>
      <div className="mt-10 pt-4 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[7px] uppercase tracking-[0.3em] opacity-20">
            <span>Built from Scratch</span>
            <span>All rights reserved</span>
            <span>Vertex Digital Bureau</span>
      </div>
    </footer>
  );
}
