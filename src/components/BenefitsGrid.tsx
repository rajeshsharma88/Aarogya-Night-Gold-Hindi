import React from "react";
import { motion } from "motion/react";
import { Zap, Shield, Flame, Footprints, ClipboardCheck, Sparkles } from "lucide-react";
import { Benefit } from "../types";

export const BenefitsGrid: React.FC = () => {
  const benefits: Benefit[] = [
    {
      id: "ben_1",
      titleHindi: "आलस और थकान का पूर्ण खात्मा",
      titleEnglish: "Daily Energy Support",
      description: "दिन भर सुस्ती को अलविदा कहें। सुबह से रात तक हाई एनर्जी और फुर्ती बरकरार रखें।"
    },
    {
      id: "ben_2",
      titleHindi: "शारीरिक बल और स्टैमिना",
      titleEnglish: "Physical Stamina Support",
      description: "आपकी मांसपेशियों की ताकत और शारीरिक सहनशक्ति को बढ़ाता है, जिससे थकना नामुमकिन हो जाता है।"
    },
    {
      id: "ben_3",
      titleHindi: "आत्मविश्वास में जबरदस्त उछाल",
      titleEnglish: "Confidence & Active Lifestyle",
      description: "सकारात्मक जीवन शेली, जोश और आत्म-विश्वास के साथ वैवाहिक व व्यावसायिक जीवन में चमकें।"
    },
    {
      id: "ben_4",
      titleHindi: "पूर्ण रूप से सुरक्षित व हर्बल",
      titleEnglish: "100% Pure Natural Wellness",
      description: "सर्टिफाइड प्राकृतिक जड़ी-बूटियों का सत्व, केमिकल और स्टेरॉयड रहित शुद्ध सुरक्षित फार्मूला।"
    },
    {
      id: "ben_5",
      titleHindi: "ऋषियों द्वारा प्रमाणित शोध",
      titleEnglish: "Traditional Ayurvedic Recipe",
      description: "प्राचीन वाजीकरण ग्रंथों के सूत्रों पर निर्मित, जिसे आधुनिक शोध की मदद से लैब-टेस्ट किया गया है।"
    },
    {
      id: "ben_6",
      titleHindi: "उपयोग में बेहद आसान व सुविधाजनक",
      titleEnglish: "Easy Everyday Capsule",
      description: "रोज पानी या गुनगुने दूध के साथ एक कैप्सूल। अपनी सुविधानुसार ऑफिस बैग में आसानी से ले जाएं।"
    }
  ];

  const getIcon = (id: string) => {
    switch(id) {
      case "ben_1": return <Zap className="w-6 h-6 text-amber-400" />;
      case "ben_2": return <Flame className="w-6 h-6 text-orange-400" />;
      case "ben_3": return <Sparkles className="w-6 h-6 text-saffron-500" />;
      case "ben_4": return <Shield className="w-6 h-6 text-emerald-400" />;
      case "ben_5": return <ClipboardCheck className="w-6 h-6 text-teal-400" />;
      default: return <Footprints className="w-6 h-6 text-amber-500" />;
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#05140e] text-white relative" id="benefits">
      {/* Visual glowing points */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-[#FF9933]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs bg-white/5 px-4 py-2 rounded-full border border-white/10">
            Aarogya Night Gold के अद्भुत परिणाम
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white mt-5 leading-tight">
            Designed for <br />
            <span className="text-[#D4AF37] italic">Peak Everyday Performance</span>
          </h2>
          <p className="text-sm md:text-base text-zinc-300 mt-4 leading-relaxed font-sans opacity-95">
            यह केवल एक सप्लिमेंट नहीं है, बल्कि आपके संपूर्ण स्वास्थ्य, मांसपेशियों की शक्ति और मानसिक रिचार्ज का एक समग्र सुरक्षा चक्र है।
          </p>
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-[#D4AF37]/35 hover:bg-white/10 transition-all flex flex-col justify-between group relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Gold light corner effect */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#D4AF37]/10 to-transparent rounded-bl-3xl pointer-events-none" />

              <div>
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-[#D4AF37]">
                  {getIcon(benefit.id)}
                </div>

                {/* English Name */}
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest font-mono">
                  {benefit.titleEnglish}
                </span>

                {/* Devnagri Title */}
                <h3 className="text-lg md:text-xl font-bold text-white mt-1.5 mb-3">
                  {benefit.titleHindi}
                </h3>

                {/* Description */}
                <p className="text-zinc-350 text-xs sm:text-sm leading-relaxed font-sans opacity-95">
                  {benefit.description}
                </p>
              </div>

              {/* Status Badge */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                <span>परिणाम (Results)</span>
                <span className="text-emerald-400 font-mono">100% सुरक्षित</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra highlights */}
        <div className="mt-14 p-[1px] rounded-2xl bg-gradient-to-r from-[#D4AF37]/40 via-[#FF9933]/50 to-[#D4AF37]/10 max-w-4xl mx-auto">
          <div className="bg-[#05140e] p-6 md:p-8 rounded-[14px] flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h4 className="text-lg md:text-xl font-bold text-[#D4AF37] font-serif italic">
                क्या आप जानते हैं? (Did You Know?)
              </h4>
              <p className="text-xs md:text-sm text-zinc-300 mt-1.5 leading-relaxed opacity-95">
                Aarogya Night Gold के हर बैच को GMP सर्टीफाइड लैब में कड़े मानदंडों के तहत तैयार किया जाता है ताकि हर एक कैप्सूल सुरक्षित हो।
              </p>
            </div>
            <div className="flex-shrink-0 bg-[#D4AF37]/10 border border-[#D4AF37]/25 px-4.5 py-2.5 rounded-full text-[#D4AF37] text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
              🛡️ GMP Certified Formula
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
