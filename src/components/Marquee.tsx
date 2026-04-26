export function Marquee() {
  const content = "3D DESIGN /// MOTION GRAPHICS /// VFX /// PRODUCT VISUALIZATION /// ANIMATION /// VERTEX /// ";
  
  return (
    <div className="relative z-40 h-8 border-y border-white/10 flex items-center bg-black overflow-hidden select-none">
      <div className="marquee flex items-center gap-6 text-[8px] font-bold tracking-[0.4em] uppercase opacity-40">
        {[...Array(4)].map((_, i) => (
          <span key={i}>{content}</span>
        ))}
      </div>
    </div>
  );
}
