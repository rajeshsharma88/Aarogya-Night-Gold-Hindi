import React from "react";
import { motion } from "motion/react";
import { Battery, Brain, ShieldAlert, TrendingDown } from "lucide-react";
import { Problem } from "../types";

export const ProblemGrid: React.FC = () => {
  const problems: Problem[] = [
    {
      id: "prob_1",
      titleHindi: "दिनभर की भारी शारीरिक थकान",
      titleEnglish: "Chronic Fatigue & Low Energy",
      description: "शाम होते-होते पूरी तरह थक जाना, घर वालों को समय न दे पाना और हमेशा सुस्ती महसूस करना।",
      iconName: "battery",
      emotionCode: "थका हुआ महसूस करना"
    },
    {
      id: "prob_2",
      titleHindi: "ऑफिस और बिज़नेस का मानसिक तनाव",
      titleEnglish: "Mental Stress & Performance Anxiety",
      description: "दिनभर के काम का दबाव और स्ट्रेस आपके आत्म-विश्वास और वैवाहिक जीवन को प्रभावित करता है।",
      iconName: "brain",
      emotionCode: "चिड़चिड़ापन और कमजोरी"
    },
    {
      id: "prob_3",
      titleHindi: "शारीरिक कमजोरी और घटता स्टैमिना",
      titleEnglish: "Reduced Stamina & Vitality",
      description: "उम्र के साथ शरीर की प्राकृतिक ताकत, स्टैमिना और जोश में गिरावट महसूस होना जो सामान्य है।",
      iconName: "stamina",
      emotionCode: "कमजोर स्टैमिना"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#05140e] text-white relative overflow-hidden" id="problems">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF9933]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-[#FF9933] font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs bg-white/5 px-4 py-2 rounded-full border border-white/10">
            क्या आप भी इस स्थिति से गुजर रहे हैं?
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-tight mt-5 leading-tight">
            Feeling Drained After <br className="hidden sm:inline" />
            <span className="text-[#FF9933] italic">a Long, Exhausting Day?</span>
          </h2>
          <p className="text-base md:text-lg text-zinc-350 mt-4 leading-relaxed font-sans opacity-95">
            आज के तनावभरे कॉर्पोरेट जीवन, अनियमित खान-पान और शारीरिक सुस्ती की वजह से लाखों पुरुष अपनी मर्दाना ताकत, एनर्जी और आत्मविश्वास खो रहे हैं।
          </p>
        </div>

        {/* Problem Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.id}
              className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 hover:border-[#FF9933]/40 transition-all flex flex-col justify-between group relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -6 }}
            >
              {/* Card top flare */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF9933]/30 to-transparent group-hover:via-[#FF9933]/80 transition-all" />
              
              <div>
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#FF9933] border border-white/10 mb-6 group-hover:scale-110 transition-transform">
                  {problem.iconName === "battery" ? (
                    <Battery className="w-6 h-6" />
                  ) : problem.iconName === "brain" ? (
                    <Brain className="w-6 h-6" />
                  ) : (
                    <TrendingDown className="w-6 h-6" />
                  )}
                </div>

                {/* Hinglish Tag */}
                <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-widest font-mono">
                  {problem.titleEnglish}
                </span>

                {/* Devnagri Title */}
                <h3 className="text-xl md:text-2xl font-bold text-white mt-2 mb-4 leading-snug">
                  {problem.titleHindi}
                </h3>

                {/* Hindi description */}
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed opacity-90">
                  {problem.description}
                </p>
              </div>

              {/* Real Customer Emotion badge at footer */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#D4AF37]" />
                  दुष्परिणाम:
                </span>
                <span className="text-xs font-bold text-[#FF9933] bg-[#FF9933]/15 px-2.5 py-1 rounded-md border border-[#FF9933]/25">
                  {problem.emotionCode}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empathy Quote block */}
        <motion.div 
          className="mt-12 md:mt-16 bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-base md:text-lg italic text-amber-100/95 leading-relaxed font-sans">
            "याद रखें कि यह कमजोरी कोई स्थाई समस्या नहीं है। सही समय पर आयुर्वेद की शुष्क ऊर्जावान संहिताओं जैसे शिलाजीत, केसर और अश्वगंधा का उचित मेल शरीर को खोया हुआ स्टैमिना वापस दिला सकता है।"
          </p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="w-8 h-[1px] bg-[#D4AF37]/55" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
              वैदिक जीवन शैली सिद्धांत
            </span>
            <div className="w-8 h-[1px] bg-[#D4AF37]/55" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};
