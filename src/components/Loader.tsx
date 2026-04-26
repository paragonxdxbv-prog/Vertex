import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-brand-black flex flex-col items-center justify-center p-8 border-[12px] border-brand-darkorange"
    >
      <div className="relative">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-8xl md:text-[14rem] font-black tracking-tighter italic font-display leading-none text-stroke-orange"
        >
          VERTEX
          <motion.div
            initial={{ height: "0%" }}
            animate={{ height: `${progress}%` }}
            className="absolute top-0 left-0 text-brand-orange overflow-hidden whitespace-nowrap"
          >
            VERTEX
          </motion.div>
        </motion.div>
      </div>
      <div className="mt-12 w-64 h-[1px] bg-white/10 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-brand-orange"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-4 text-[10px] uppercase font-bold tracking-[0.5em] text-brand-orange opacity-60">
        Assembling Reality... {progress}%
      </p>
    </motion.div>
  );
}
