import { motion } from 'motion/react';
import { SphereCanvas } from './SphereCanvas';

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden p-4 border-x-[6px] border-brand-darkorange">
      {/* 3D Sphere Background */}
      <SphereCanvas />

      <div className="relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 px-2 py-0.5 border border-brand-orange/40 text-brand-orange text-[8px] tracking-[0.4em] uppercase font-bold bg-brand-orange/5"
        >
          3D Creative Bureau
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-[4rem] italic font-black leading-[0.85] tracking-tighter uppercase font-display"
        >
          We Sculpt the<br />
          <span className="text-brand-orange glow-orange">Impossible.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-6 text-xs md:text-sm opacity-60 max-w-md tracking-wide font-medium"
        >
          3D design. Motion graphics. Visual effects. All from scratch. We build high-fidelity digital realities from the first vertex.
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 10 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.8 }}
           className="mt-8 flex flex-col md:flex-row gap-4"
        >
          <button className="px-5 py-2.5 bg-brand-orange text-brand-black text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(255,107,0,0.2)]">
            View Our Work
          </button>
          <button className="px-5 py-2.5 border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-brand-black transition-all">
            Get in touch
          </button>
        </motion.div>
      </div>

      {/* Floating particles - subtle CSS circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-brand-orange/30 rounded-full"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: Math.random()
            }}
            animate={{
              y: [null, "-100%"],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
          />
        ))}
      </div>
    </section>
  );
}
