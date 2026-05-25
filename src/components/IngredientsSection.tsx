import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Sparkles, CheckCircle2, ShieldCheck } from "lucide-react";
import { Ingredient } from "../types";

export const IngredientsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("ing_shilajit");

  const ingredients: Ingredient[] = [
    {
      id: "ing_kesar",
      nameEnglish: "Kesar (Premium Saffron)",
      nameHindi: "शुद्ध कश्मीरी केसर",
      description: "केसर शरीर में रक्त संचार (blood circulation) को सुधारने, मानसिक तनाव कम करने और प्राकृतिक जोश व ऊर्जा का संचार करने के लिए विश्व विख्यात है।",
      iconType: "saffron",
      benefits: ["रक्त परिसंचरण को बढ़ावा दे", "तनाव और एंग्जायटी दूर करे", "प्राकृतिक मूड और जोश सुधारे"]
    },
    {
      id: "ing_shilajit",
      nameEnglish: "Shudh Shilajit (Himalayan)",
      nameHindi: "हिमालयन शुद्ध शिलाजीत",
      description: "हिमालय के पहाड़ों से प्राप्त शिलाजीत 84+ खनिजों (minerals) और फुल्विक एसिड का प्रमुख स्रोत है। यह पुरुषों में टेस्टोस्टेरोन और सहनशक्ति (endurance) बढ़ाता है।",
      iconType: "shilajit",
      benefits: ["फिजिकल स्टैमिना दोगुना करे", "टेस्टोस्टेरोन की मात्रा स्वस्थ रखे", "एजिंग और कमजोरी दूर करे"]
    },
    {
      id: "ing_ashwagandha",
      nameEnglish: "Ashwagandha (Root Extract)",
      nameHindi: "औषधीय अश्वगंधा",
      description: "यह एक शक्तिशाली एडाप्टोजेन है जो तनाव पैदा करने वाले कोर्टिसोल हार्मोन को नियंत्रित कर शरीर को शांत, मजबूत और ऊर्जावान बनाने में मदद करता है।",
      iconType: "ashwagandha",
      benefits: ["स्ट्रेस हार्मोन को कम करे", "मांसपेशियों और ताकत को बढ़ाए", "गहरी और रिलैक्स नींद में मददगार"]
    },
    {
      id: "ing_musli",
      nameEnglish: "Safed Musli (Safed Musli extract)",
      nameHindi: "वाजीकारक सफेद मूसली",
      description: "प्राचीन ग्रंथों में 'प्राकृतिक स्वास्थ्य टॉनिक' के रूप में प्रसिद्ध सफेद मूसली थके हुए ऊतकों (tissues) को नवजीवन देती है और इम्युनिटी को मजबूत करती है।",
      iconType: "musli",
      benefits: ["शारीरिक बल और फुर्ती बढ़ाए", "इम्युनिटी सिस्टम को स्ट्रांग करे", "धातु पुष्टता प्रदान करे"]
    },
    {
      id: "ing_gokshura",
      nameEnglish: "Gokshura & Kaunch",
      nameHindi: "गोक्षुर एवं कौंच बीज",
      description: "यह अनोखा मेल शरीर के मुख्य हार्मोनों को संतुलित रखता है, यूरिनरी हेल्थ को बेहतर बनाता है और वीर्यबल व धातु को शक्ति प्रदान करता है।",
      iconType: "gokshura",
      benefits: ["मांसपेशियों में रक्त प्रवाह बढ़ाए", "शारीरिक स्फूर्ति बरकरार रखे", "हार्मोनल संतुलन बनाए रखे"]
    }
  ];

  const activeIngredient = ingredients.find(ing => ing.id === activeTab) || ingredients[0];

  return (
    <section className="py-16 md:py-24 bg-[#05140e] border-y border-white/10 text-white relative" id="ingredients">
      {/* Background radial soft light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-1.5 mb-3 text-[#D4AF37]">
            <Leaf className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-xs md:text-sm font-bold uppercase tracking-[0.15em] font-mono">
              100% प्राकृतिक जड़ी-बूटियों का सत्व
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-tight leading-tight">
            The Traditional Secrets of <br />
            <span className="text-[#D4AF37] italic">Ayurvedic Gold Vitality</span>
          </h2>
          <p className="text-sm md:text-base text-zinc-300 mt-4 leading-relaxed font-sans opacity-95">
            Aarogya Night Gold में मिलाए गए सभी तत्व पूरी तरह प्राकृतिक तथा जड़ी-बूटियों के शुद्ध अर्क (pure extracts) हैं जो बिना किसी दुष्परिणाम के आपको शक्ति देते हैं।
          </p>
        </div>

        {/* Tab Selector & Detailed View - Layout Splits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-8">
          
          {/* LEFT: Accordion-like triggers (List of Ingredients) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {ingredients.map((ing) => {
              const isActive = ing.id === activeTab;
              return (
                <button
                  key={ing.id}
                  onClick={() => setActiveTab(ing.id)}
                  className={`w-full text-left p-4 rounded-xl border flex items-center justify-between transition-all relative overflow-hidden group ${
                    isActive
                      ? "bg-white/10 border-[#D4AF37]/50 shadow-md shadow-black/30"
                      : "bg-white/5 border-white/10 hover:border-white/25 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center gap-3.5 relative z-10">
                    {/* Circle icon with gradient */}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${
                      isActive ? "bg-[#D4AF37] text-[#05140e]" : "bg-white/5 text-[#D4AF37] group-hover:text-amber-400"
                    }`}>
                      {ing.nameHindi[0]}
                    </div>
                    <div>
                      <h4 className={`text-sm md:text-base font-bold leading-tight ${isActive ? "text-[#D4AF37]" : "text-stone-300"}`}>
                        {ing.nameHindi}
                      </h4>
                      <p className="text-[10px] md:text-xs text-zinc-400 group-hover:text-zinc-350 transition-colors font-mono">
                        {ing.nameEnglish}
                      </p>
                    </div>
                  </div>

                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="w-1.5 h-6 rounded-full bg-[#D4AF37] relative z-10"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT: Detailed Card Showcase based on active tab */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIngredient.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 min-h-[380px] flex flex-col justify-between relative overflow-hidden"
              >
                {/* Visual Accent Corner Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF9933]/10 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />

                <div>
                  {/* Top Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] sm:text-xs font-black uppercase text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1 rounded-full border border-[#D4AF37]/20 tracking-wider flex items-center gap-1.5 animate-pulse">
                      <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                      10x Potent Extract
                    </span>
                    <span className="text-[10px] sm:text-xs font-bold text-zinc-300 flex items-center gap-1 font-mono">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> Lab Tested
                    </span>
                  </div>

                  {/* Brand Titles */}
                  <h3 className="text-2xl md:text-3xl font-serif text-white leading-tight font-bold">
                    {activeIngredient.nameHindi}
                  </h3>
                  <p className="text-xs md:text-sm text-[#D4AF37] font-semibold tracking-wider uppercase font-mono mt-1">
                    {activeIngredient.nameEnglish}
                  </p>

                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed mt-4 font-sans border-l-2 border-[#D4AF37]/30 pl-4 opacity-95">
                    {activeIngredient.description}
                  </p>
                </div>

                {/* Sub Benefits bullet representation */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <h5 className="text-xs font-extrabold text-[#D4AF37] uppercase tracking-[0.15em] mb-4 font-mono">
                    मुख्य आयुर्वेदिक लाभ (Key Benefits)
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeIngredient.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-zinc-200">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                        <span className="text-xs sm:text-sm font-semibold">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footnote reassurance */}
                <div className="mt-6 text-[10px] text-zinc-400 text-right italic font-mono uppercase tracking-tight">
                  Sourced ethically from deep {activeIngredient.id === "ing_shilajit" ? "Himalayan ranges" : "Indian organic reserves"}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
