import React from "react";
import { motion } from "motion/react";
import { 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  ShieldCheck, 
  Leaf, 
  Flame, 
  Award, 
  Sparkles, 
  Clock, 
  Truck, 
  Lock,
  FlaskConical,
  Package
} from "lucide-react";
import { AarogyaBottle } from "./components/AarogyaBottle";
import { ProblemGrid } from "./components/ProblemGrid";
import { IngredientsSection } from "./components/IngredientsSection";
import { BenefitsGrid } from "./components/BenefitsGrid";
import { Testimonials } from "./components/Testimonials";
import { ExpertConsultation } from "./components/ExpertConsultation";
import { FAQAccordion } from "./components/FAQAccordion";
import { BottomStickyBar } from "./components/BottomStickyBar";

export default function App() {
  // Conversion links
  const contactPhone = "tel:+918800000000";
  const whatsappLink = "https://wa.me/918800000000?text=Hi,%20I%20am%20interested%20in%20Aarogya%20Night%20Gold%2520and%2520want%2520free%2520consultation.";

  // Key benefits array for Hero section
  const heroBenefits = [
    { textHindi: "मर्दाना ताकत व जोश को बढ़ाए", textEnglish: "Supports Male Vitality" },
    { textHindi: "दिनभर का आलस और थकान दूर करे", textEnglish: "Helps Reduce Fatigue" },
    { textHindi: "मजबूत शारीरिक बल और एनर्जी", textEnglish: "Supports Strength & Stamina" },
    { textHindi: "100% शुद्ध जैविक जड़ी-बूटियों का सत्व", textEnglish: "Ayurvedic Herbal Formula" },
    { textHindi: "रोजाना उपयोग में आसान कैप्सूल", textEnglish: "Easy Daily Use" }
  ];

  const handleScrollToConsultation = () => {
    const el = document.getElementById("consultation");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#05140e] text-white selection:bg-[#D4AF37] selection:text-[#05140e] font-sans pb-16 sm:pb-0">
      
      {/* GLOBAL TRUST BAR (Topmost Header) */}
      <header className="bg-[#05140e]/90 backdrop-blur-md border-b border-white/10 sticky top-0 z-40 px-4 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo element */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <span className="text-[#05140e] font-black text-lg">A</span>
            </div>
            <span className="font-display font-black text-sm tracking-widest sm:text-lg text-[#D4AF37]">
              AAROGYA <span className="text-white font-serif italic">Night Gold</span>
            </span>
          </div>

          {/* Verification Badge */}
          <div className="hidden md:flex items-center gap-1.5 text-xs text-zinc-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="opacity-80">ISO 22000 & GMP Certified Wellness Facility</span>
          </div>

          {/* Quick Consultation CTA */}
          <div className="flex items-center gap-3">
            <a 
              href={contactPhone}
              className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-black bg-[#D4AF37] hover:bg-white px-3.5 py-2 rounded-full transition-colors shadow-md"
            >
              <Phone className="w-3 h-3 animate-pulse" />
              <span>कॉल करें (Call)</span>
            </a>
          </div>

        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 md:py-24 bg-gradient-to-b from-[#05140e] via-black/20 to-[#05140e]">
        
        {/* Saffron and Gold luxury lighting flares as per design HTML */}
        <div className="absolute top-10 right-1/4 w-[400px] h-[400px] bg-[#FF9933]/10 rounded-full blur-[100px] -z-10" />
        <div className="absolute top-1/3 left-10 w-[350px] h-[350px] bg-[#D4AF37]/10 rounded-full blur-[100px] -z-10" />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
            
            {/* HERO COLUMN 1: Compelling Copy & CTA */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              
              {/* Premium Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/35 rounded-full text-[#D4AF37] text-xs font-black uppercase tracking-widest shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                <span>Premium Ayurvedic Male Vitality</span>
              </div>

              {/* Catchy headline - transformed with serif editorial emphasis */}
              <h1 className="text-3.5xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight leading-tight mt-5 mb-4">
                हर दिन महसूस करें <span className="text-[#D4AF37] italic">जोश</span>, शक्ति और <span className="text-[#D4AF37] italic">आत्मविश्वास</span>
                <span className="block text-xl sm:text-2xl md:text-3xl text-zinc-300 font-sans font-light tracking-tight mt-4">
                  "Feel Energetic, Active & Confident Every Day"
                </span>
              </h1>

              {/* Subtitle description */}
              <p className="text-sm sm:text-base md:text-lg text-zinc-300 leading-relaxed max-w-xl font-sans mt-2 opacity-90">
                Ayurvedic wellness support designed to help men maintain energy, stamina, and vitality naturally. आधुनिक तनावमुक्त जीवन, उत्तम स्टैमिना और नेचुरल ऊर्जा प्रदान करने के लिए शुद्घ औषधियों का बेहतरीन तालमेल।
              </p>

              {/* Benefit tags stack with bordered layout */}
              <div className="mt-8 space-y-2.5 w-full max-w-md text-left">
                {heroBenefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-2.5 bg-white/5 p-3 rounded-xl border border-white/10 hover:border-[#D4AF37]/40 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-stone-100 leading-tight">
                        {benefit.textHindi}
                      </p>
                      <p className="text-[10px] text-[#D4AF37] font-bold tracking-wider font-mono uppercase mt-1">
                        {benefit.textEnglish}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CALL-TO-ACTION BUTTONS (High Contrast & Pulsing) */}
              <div className="mt-8 w-full max-w-md flex flex-col sm:flex-row gap-4">
                
                {/* Primary Button: Click-To-Call */}
                <a
                  href={contactPhone}
                  className="flex-1 py-4 px-5 bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] hover:scale-[1.01] active:scale-95 text-stone-950 font-black text-sm md:text-base uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 relative overflow-hidden group border-b-2 border-stone-950/20"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                  <Phone className="w-5 h-5 animate-bounce" />
                  📞 Call Now (कॉल करें)
                </a>

                {/* Secondary Button: WhatsApp Expert Consultation */}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-4 px-5 bg-[#25D366] hover:bg-[#20ba59] hover:scale-[1.01] active:scale-95 text-white font-black text-sm md:text-base uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 border-b-2 border-emerald-750"
                >
                  <MessageSquare className="w-5 h-5 fill-current animate-pulse" />
                  💬 WhatsApp Expert
                </a>

              </div>

              {/* Free Advice Banner */}
              <button 
                onClick={handleScrollToConsultation}
                className="mt-5 text-xs font-semibold text-zinc-300 hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 cursor-pointer group"
              >
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>निःशुल्क डॉक्टर परामर्श के लिए यहाँ क्लिक करें (Free Advice)</span>
                <span className="group-hover:translate-x-1 transition-transform text-[#D4AF37]">→</span>
              </button>

              {/* Trust Badges row */}
              <div className="mt-10 pt-8 border-t border-white/10 w-full grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: <Leaf className="w-5 h-5 text-[#D4AF37]" />, title: "100% Ayurvedic" },
                  { icon: <ShieldCheck className="w-5 h-5 text-[#D4AF37]" />, title: "Privacy Assured" },
                  { icon: <FlaskConical className="w-5 h-5 text-[#D4AF37]" />, title: "Pure Lab Extracts" },
                  { icon: <Package className="w-5 h-5 text-[#D4AF37]" />, title: "Discreet Delivery" }
                ].map((badge, idx) => (
                  <div 
                    key={idx} 
                    className="flex flex-col items-center justify-center bg-white/[0.03] hover:bg-white/[0.08] p-4 rounded-xl border border-white/10 hover:border-[#D4AF37]/40 shadow-sm transition-all duration-300 group cursor-default"
                  >
                    <div className="mb-2.5 flex items-center justify-center w-10 h-10 rounded-full bg-[#D4AF37]/10 group-hover:bg-[#D4AF37]/25 group-hover:scale-110 transition-all duration-300">
                      {badge.icon}
                    </div>
                    <span className="text-[10px] uppercase font-bold text-zinc-300 group-hover:text-[#D4AF37] tracking-wider text-center transition-colors duration-300 font-mono">
                      {badge.title}
                    </span>
                  </div>
                ))}
              </div>

            </div>

            {/* HERO COLUMN 2: Premium Bottle Mockup & User Badge */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative mt-10 lg:mt-0">
              
              {/* Product Bottle component */}
              <AarogyaBottle glow={true} className="z-10" />

              {/* Lifestyle overlapping element representing Confident Male */}
              <motion.div 
                className="absolute top-2.5 -right-2 md:right-0 bg-[#05140e]/95 rounded-2xl p-3.5 border border-white/10 shadow-2xl max-w-[150px] sm:max-w-[180px] z-20 flex gap-2.5 items-center backdrop-blur-sm"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" 
                  alt="Confident Man" 
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-[#D4AF37]/50 flex-shrink-0"
                />
                <div className="text-left leading-tight">
                  <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-wider">कस्टमर चॉइस</p>
                  <p className="text-[11px] font-extrabold text-white">"ऊर्जा और आत्मविश्वास का नया राज"</p>
                </div>
              </motion.div>

              {/* Second floating capsule tag */}
              <motion.div 
                className="absolute bottom-16 -left-2 md:-left-4 bg-black/40 backdrop-blur-md rounded-full px-4 py-1.5 border border-[#D4AF37]/35 shadow-lg z-20 flex gap-2 items-center"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span className="text-[10px] sm:text-xs font-extrabold text-[#D4AF37] uppercase tracking-widest flex items-center gap-1 font-mono">
                  <Flame className="w-3.5 h-3.5 fill-current text-[#D4AF37]" /> Active Energy Formula
                </span>
              </motion.div>

            </div>

          </div>
        </div>

        {/* Waves transition */}
        <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#05140e] to-transparent" />
      </section>

      {/* PROBLEMS SECTION (Lifestyle & Exhaustion) */}
      <ProblemGrid />

      {/* SOLUTIONS SECTION (Ayurvedic Showcase) */}
      <IngredientsSection />

      {/* BENEFITS SECTION (Modern performance grid) */}
      <BenefitsGrid />

      {/* CUSTOMER TESTIMONIALS SECTION */}
      <Testimonials />

      {/* EXPERT ADVICE & CONSULTATION CALLBACK ENGINE */}
      <ExpertConsultation />

      {/* FREQUENTLY ASKED QUESTIONS Accordions */}
      <FAQAccordion />

      {/* CLOSING / FINAL CALL-TO-ACTION (High urgency, premium finish) */}
      <section className="py-20 bg-gradient-to-b from-black/20 via-[#05140e] to-[#05140e] text-white relative border-t border-white/10 overflow-hidden">
        {/* Golden circles glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          
          <div className="w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl border border-[#05140e] transform rotate-6 animate-pulse">
            <Award className="w-10 h-10 text-stone-950" />
          </div>

          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-tight leading-tight">
            Support Your Daily Energy &<br />
            <span className="bg-gradient-to-r from-amber-200 via-[#D4AF37] to-amber-600 bg-clip-text text-transparent italic">
              Vitality Naturally
            </span>
          </h2>
          <p className="text-sm md:text-base text-zinc-300 max-w-xl mx-auto mt-4 leading-relaxed font-sans opacity-95">
            आज ही प्राकृतिक आयुर्वेद को गले लगाएं, और हासिल करें वो स्टैमिना जिसके आप हकदार हैं। हमारे प्रमाणित डॉक्टर आपकी गोपनीयता की गारंटी लेते हैं।
          </p>

          {/* Golden Urgencies Block */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto text-left">
            
            <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-3">
              <Truck className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase text-stone-100 tracking-wider">Free Delivery</p>
                <p className="text-[10px] text-zinc-400">पूरे भारत में निःशुल्क फास्ट डिलीवरी</p>
              </div>
            </div>

            <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-3">
              <Lock className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase text-stone-100 tracking-wider">Discreet Box</p>
                <p className="text-[10px] text-zinc-400">गुपचुप डिलीवरी - बाहर कोई नाम नहीं</p>
              </div>
            </div>

            <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#FF9933] flex-shrink-0" />
              <div>
                <p className="text-xs font-bold uppercase text-stone-100 tracking-wider">Limited Batches</p>
                <p className="text-[10px] text-zinc-400">शुद्ध और सीमित बैच (100% ओरिजिनल)</p>
              </div>
            </div>

          </div>

          {/* Strong final row of Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            
            {/* Phone */}
            <a
              href={contactPhone}
              className="flex-1 py-4 px-6 bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] hover:scale-[1.01] text-stone-950 font-black text-sm uppercase tracking-widest rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 transform active:scale-95"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              📞 Call Advisor Now
            </a>

            {/* WA */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-4 px-6 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm uppercase tracking-widest rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 transform active:scale-95"
            >
              <MessageSquare className="w-4 h-4 fill-current animate-pulse" />
              💬 WHATSAPP INQUIRY
            </a>

          </div>

          <div className="mt-6 flex items-center justify-center gap-1.5 text-[10px] text-[#D4AF37] uppercase tracking-widest font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Privacy Assured • No explicit medical claims • Ayurvedic Wellness Solution</span>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black/40 text-zinc-400 py-10 border-t border-white/10 text-xs text-center px-4 font-sans leading-relaxed">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="font-extrabold uppercase text-[#D4AF37] tracking-widest font-serif italic text-sm">
            Aarogya Night Gold Plus – All Rights Reserved
          </p>
          <p className="max-w-2xl mx-auto text-[11px] text-zinc-500">
            Disclaimer: Aarogya Night Gold is an Ayurvedic proprietary formula comprising purely organic botanical elements. It supports vitality and energy levels as part of a balanced diet and regular lifestyle. Wording on this page serves general knowledge and represents typical historical benefits of pure herbs (Ashwagandha, Shilajit, Kesar) and does not replace professional consultation. Consult medical practitioners before start.
          </p>
          <div className="flex justify-center gap-4 pt-2 text-[10px] font-bold uppercase tracking-wider text-zinc-450">
            <span>GMP Cert No: HP-291-AY</span>
            <span>•</span>
            <span>Made in India</span>
            <span>•</span>
            <span>Strictly Discreet Delivery</span>
          </div>
        </div>
      </footer>

      {/* PERSISTENT BOTTOM STICKY BAR FOR IMMEDIATE MOBILE CONVERSIONS */}
      <BottomStickyBar />

    </div>
  );
}
