import React from "react";
import { motion } from "motion/react";

interface AarogyaBottleProps {
  className?: string;
  glow?: boolean;
}

export const AarogyaBottle: React.FC<AarogyaBottleProps> = ({ className = "", glow = true }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background radial gold aura (glow effect) */}
      {glow && (
        <div className="absolute w-[120%] h-[120%] bg-radial from-amber-500/15 via-amber-600/5 to-transparent blur-3xl pointer-events-none rounded-full" />
      )}

      {/* Floating Sparkles around the bottle */}
      <div className="absolute inset-0 pointer-events-none overflow-visible">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-amber-400 rounded-full opacity-60 filter blur-[0.5px]"
            animate={{
              y: [0, -60 - (i * 10), -120],
              x: [0, (i % 2 === 0 ? 30 : -30) * Math.sin(i), (i % 2 === 0 ? 15 : -15)],
              opacity: [0, 0.8, 0],
              scale: [0.6, 1.2, 0.4],
            }}
            transition={{
              duration: 3 + (i * 0.5),
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut"
            }}
            style={{
              bottom: "20%",
              left: `${35 + (i * 6)}%`,
            }}
          />
        ))}
      </div>

      {/* Main Interactive Bottle Chassis */}
      <motion.div
        className="relative w-72 sm:w-80 md:w-96 aspect-[1/1.9] select-none filter drop-shadow-[0_25px_30px_rgba(0,0,0,0.65)]"
        whileHover={{
          y: -8,
          rotate: -1,
          scale: 1.02,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      >
        {/* Shadow under bottle */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-6 bg-black/55 rounded-full filter blur-md pointer-events-none" />

        {/* BOTTLE BODY CONTAINER: Made with premium dark-amber semi-transparency */}
        <div className="relative w-full h-full flex flex-col items-center overflow-visible rounded-[40px] pointer-events-auto">
          
          {/* 1. BROWN APOTHECARY CAP */}
          <div className="relative w-[82%] h-[15%] bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 rounded-lg flex flex-col justify-between items-center z-20 border-b border-amber-900/40">
            {/* Top Cap Lip */}
            <div className="w-full h-3 bg-gradient-to-r from-stone-800 to-stone-900 rounded-t-lg" />
            
            {/* Thread ribs (Vertical brown ridges like image) */}
            <div className="flex-1 w-[96%] flex justify-between px-1 gap-[3px]">
              {[...Array(24)].map((_, idx) => (
                <div 
                  key={idx} 
                  className="w-[3px] h-full bg-gradient-to-r from-stone-800 via-yellow-950/10 to-stone-900/90 rounded-sm opacity-90"
                />
              ))}
            </div>

            {/* Bottom Cap Lip */}
            <div className="w-full h-2 bg-stone-900 rounded-b-lg border-t border-stone-800/40" />
          </div>

          {/* 2. BOTTLE NECK */}
          <div className="w-[66%] h-[4%] bg-gradient-to-r from-stone-900/90 via-amber-955/80 to-stone-950/95 z-10 border-x border-amber-950/40" />

          {/* 3. AMBER GLASS BODY (GLOSSY & TRANSPARENT EFFECT) */}
          <div className="relative flex-1 w-full bg-gradient-to-r from-amber-950/95 via-stone-900/90 to-amber-950/98 rounded-t-[38px] rounded-b-[40px] border-t border-x border-amber-900/20 flex flex-col items-center justify-start pt-3 overflow-visible">
            
            {/* Glass Highlights (Glares for 3D look) */}
            <div className="absolute top-[2%] left-[4%] w-[4%] h-[92%] bg-gradient-to-r from-white/12 to-transparent rounded-r-full blur-[0.5px] pointer-events-none" />
            <div className="absolute top-[1.5%] right-[3.5%] w-[3%] h-[92%] bg-gradient-to-r from-transparent to-white/7 rounded-l-full blur-[0.5px] pointer-events-none" />
            <div className="absolute top-[5%] left-[12%] w-[18%] h-[6%] bg-white/5 rounded-full blur-[2px] transform -rotate-12 pointer-events-none" />

            {/* 4. PREMIUM FRONT LABEL */}
            <div className="relative w-[96%] h-[74%] mt-2 rounded-[22px] bg-gradient-to-b from-teal-900 via-teal-950 to-stone-950 border border-teal-800/20 overflow-hidden shadow-inner flex flex-col z-10">
              
              {/* Gold foil metallic borders */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-600 via-amber-300 to-amber-600" />
              <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-amber-600 via-amber-300 to-amber-600" />

              {/* Tagline: "पहला सुख निरोगी काया" */}
              <div className="w-full pt-1.5 text-center">
                <span className="text-[9px] sm:text-[11px] font-medium text-emerald-300 tracking-wider font-sans drop-shadow-sm">
                  पहला सुख निरोगी काया
                </span>
              </div>

              {/* Brand Logo & Name: "AAROGYA INDIA" */}
              <div className="flex items-center justify-center gap-1.5 pt-0.5 pb-1">
                <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
                <span className="text-xs font-semibold text-white tracking-widest font-sans flex items-center">
                  AAR<span className="text-emerald-400">O</span>GYA INDIA
                </span>
              </div>

              {/* Main Product Title "AAROGYANIGHT GOLD Plus" */}
              <div className="px-3 text-center flex flex-col items-center">
                <h3 className="text-lg md:text-xl font-extrabold text-white tracking-wide leading-none select-none uppercase font-sans">
                  AAROGYANIGHT
                </h3>
                
                {/* GOLD in giant shimmering 3D volumetric style */}
                <div className="relative py-0.5 mt-0.5">
                  <span className="text-2xl md:text-3xl font-black bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent italic tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    GOLD
                  </span>
                  {/* Subtle golden horizontal line under GOLD */}
                  <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-4/5 h-[1.5px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                </div>

                {/* "Plus" text, neon saffron with hand-drawn underline */}
                <div className="mt-1 flex flex-col items-center">
                  <span className="text-[10px] md:text-xs font-bold text-orange-400 tracking-widest italic uppercase bg-orange-950/40 px-2 py-0.5 rounded-full border border-orange-500/20">
                    Plus
                  </span>
                </div>
              </div>

              {/* TWO COLUMN GRID CONTENT */}
              <div className="flex-1 grid grid-cols-12 px-3 pt-3.5 pb-2 ml-0.5 items-end relative overflow-visible">
                
                {/* LEFT Side: Bullet Points (Helpful In:) */}
                <div className="col-span-7 flex flex-col justify-end text-left select-none relative z-15">
                  <p className="text-[9px] md:text-[11px] font-bold text-amber-300 uppercase tracking-wider mb-1">
                    Helpful In:
                  </p>
                  <ul className="space-y-[3px] md:space-y-[4px]">
                    {[
                      "Extra Strength",
                      "Boost Vitality",
                      "Energy & Stamina",
                      "Herbal Libido Booster"
                    ].map((item, id) => (
                      <li key={id} className="flex items-center text-[8px] md:text-[9.5px] text-zinc-100 font-medium leading-none">
                        {/* Shimmering Yellow Bullet */}
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5 flex-shrink-0 animate-pulse" />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* RIGHT SIDE: FIERY GOLDEN HORSE */}
                <div className="col-span-5 relative h-full flex items-end justify-center overflow-visible select-none pointer-events-none">
                  {/* Horse Inner Aura */}
                  <div className="absolute bottom-1 w-16 h-16 bg-amber-500/30 rounded-full blur-xl animate-pulse pointer-events-none" />
                  
                  {/* Fire Horse SVG graphic matching real label */}
                  <motion.svg 
                    className="w-16 h-16 md:w-20 md:h-20 text-orange-400 filter drop-shadow-[0_0_8px_rgba(239,68,68,0.7)]" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {/* Running Horse silhouette integrated with tribal flames */}
                    <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z" className="hidden" /* Standard cloud fallback */ />
                    {/* Genuine Artistically Styled Rearing Dynamic Horse */}
                    <path d="M3 13c3-1 5.5-2.5 7.5-5 1.5-2 3.5-3 6.5-1.5-1-.5-2 0-3 1.5s-2 3.5-1 5c.5.8 1.5 1.5 1.5 2.5 0 1-1.5 2-2.5 1.5s-1.5-2.5-2-3-1.5-.5-2.5 0c-1 .5-2 1-3.5.5s-1.5-1.5-1-3zm15-4s-1-2-3.5-2.5c2 .5 2.5 2 3.5 2.5zm-5.5.5c-.8.8-1 1.5-.2 2.3.8.8 1.5.2 2.3-.2l-2.1-2.1zm8.5 7.5s-2-1.5-3.5-.5c1-1 3.5.5 3.5.5z" />
                    {/* Add wings / flame strokes */}
                    <path d="M11 5c2-2 5-1.5 7 1-1-1-3.5-.5-5-.5-1-1.5-2-.5-2-.5zm8 4c1 1.5.5 4 0 5-1.5-1-2-3-1-4 .5-.5.8-.8 1-1z" fill="#EAB308" className="opacity-80" />
                    <path d="M7 11c1.5-1.5 3-2.5 4.5-3 .5 1-1 2-2.5 2.5s-1.5.5-2-.5z" fill="#EF4444" className="opacity-90" />
                  </motion.svg>
                </div>
              </div>

              {/* Bottom Label metadata text (Net Qty: 10 Capsules) */}
              <div className="px-3 pb-1.5 flex justify-between items-center text-[7.5px] md:text-[9.5px] text-zinc-400 tracking-wide font-sans select-none z-10">
                <span className="opacity-80">Mfg Lic No: HP-291-AY</span>
                <span className="font-semibold text-amber-400 bg-amber-950/50 px-1.5 py-0.5 rounded-sm border border-amber-500/20">
                  Net Qty: 10 Capsules
                </span>
              </div>
            </div>

            {/* 5. BOTTOM GLASS FOOT */}
            <div className="w-[96%] h-[3%] mb-3 bg-gradient-to-r from-stone-900 via-amber-955/60 to-stone-950 rounded-b-[20px] opacity-85 border-b border-amber-900/30" />
          </div>
        </div>

        {/* 6. DYNAMIC NATURAL HERBAL BASE DECORATION (At the base of the bottle like the picture!) */}
        <div className="absolute -bottom-3 -left-4 w-[60%] h-[30%] pointer-events-none select-none z-20 overflow-visible">
          {/* Saffron filaments, Shilajit rocks, Herbs Pile (Stunning CSS/SVG layout) */}
          <div className="relative w-full h-full flex items-end justify-start">
            
            {/* Shilajit dark shiny mountain rocks (Gradients) */}
            <div className="absolute left-1 bottom-0 w-20 h-10 bg-gradient-to-tr from-stone-900 via-zinc-800 to-stone-900 rounded-tr-xl rounded-bl-xl border-t border-zinc-700/30 transform rotate-6 shadow-md" />
            <div className="absolute left-6 bottom-1 w-14 h-8 bg-gradient-to-tr from-stone-950 to-zinc-700 rounded-lg transform -rotate-12 opacity-90" />

            {/* Glowing Saffron (Red-orange strands) */}
            {[...Array(5)].map((_, i) => (
              <svg 
                key={i}
                className="absolute text-orange-500 animate-pulse" 
                style={{
                  left: `${15 + (i * 8)}px`,
                  bottom: `${14 + (i * 2)}px`,
                  width: "14px",
                  height: "22px",
                  transform: `rotate(${-30 + (i * 15)}deg)`,
                  animationDelay: `${i * 0.3}s`
                }}
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707" />
              </svg>
            ))}

            {/* Tiny green leaves representation of organic herbs */}
            <div className="absolute left-10 bottom-0 w-8 h-5 bg-emerald-700/80 rounded-full transform rotate-45 border border-emerald-500/20 shadow-sm" />
            <div className="absolute left-14 bottom-1 w-6 h-4 bg-emerald-600/90 rounded-full transform -rotate-12 border border-emerald-400/20" />
            
            {/* Saffron threads red glow background */}
            <div className="absolute left-4 bottom-2 w-12 h-4 bg-red-600/25 blur-md rounded-full pointer-events-none" />
          </div>
        </div>

        {/* 7. SECURE / LAB CERTIFIED GOLD MEDAL SHIELD FLOATING (As a trust graphic) */}
        <div className="absolute -top-3 -right-3 w-16 h-16 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 rounded-full flex flex-col items-center justify-center border-2 border-stone-900 shadow-lg z-25 text-center leading-none p-1 pointer-events-none select-none">
          <span className="text-[7.5px] font-black text-stone-950 uppercase tracking-tighter">100%</span>
          <span className="text-[8px] font-extrabold text-stone-950 uppercase leading-tight">NATURAL</span>
          <span className="text-[6.5px] font-bold text-stone-900 tracking-tight">AYURVEDIC</span>
        </div>
      </motion.div>
    </div>
  );
};
