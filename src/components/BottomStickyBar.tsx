import React from "react";
import { Phone, MessageSquare } from "lucide-react";

export const BottomStickyBar: React.FC = () => {
  const representativePhone = "tel:+918800000000"; // Compliant lead route
  const whatsappUrl = "https://wa.me/918800000000?text=Hi,%20I%20am%20interested%20in%20Aarogya%20Night%20Gold%2520and%2520want%2520free%2520consultation.";

  return (
    <div className="fixed bottom-0 inset-x-0 bg-[#05140e]/95 backdrop-blur-md border-t border-white/10 py-3 px-4 z-50 sm:hidden flex gap-3 shadow-2xl filter drop-shadow-[0_-5px_15px_rgba(0,0,0,0.8)]">
      
      {/* 📞 Call Now Button */}
      <a
        href={representativePhone}
        className="flex-1 bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] active:scale-95 text-stone-950 font-black text-xs sm:text-xs uppercase tracking-wider py-3.5 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-black/25 transition-all font-sans"
      >
        <span className="relative flex h-3 w-3 mr-0.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-stone-900 opacity-75" />
          <Phone className="w-3 h-3 text-stone-950 relative" />
        </span>
        📞 Call Now
      </a>

      {/* 💬 WhatsApp Expert Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 bg-gradient-to-r from-emerald-700 to-emerald-600 border border-[#D4AF37]/35 text-white active:scale-95 font-black text-xs sm:text-xs uppercase tracking-wider py-3.5 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-emerald-950/20 transition-all font-sans"
      >
        <span className="relative flex h-3 w-3 mr-0.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <MessageSquare className="w-3 h-3 text-white relative fill-current" />
        </span>
        💬 WhatsApp Expert
      </a>

    </div>
  );
};
