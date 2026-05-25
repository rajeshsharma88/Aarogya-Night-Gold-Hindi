import React from "react";
import { motion } from "motion/react";
import { Star, CheckCircle, ShieldCheck } from "lucide-react";
import { Testimonial } from "../types";

export const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    {
      id: "test_1",
      name: "राजेश कुमार",
      age: 42,
      city: "नई दिल्ली",
      rating: 5,
      text: "बिज़नेस के चलते मेरी सोने की टाइमिंग बहुत खराब थी और पूरे दिन सुस्ती चढ़ी रहती थी। डॉक्टर मित्रा जी की सलाह पर मैंने Aarogya Night Gold लेना शुरू किया। आज मुझे शारीरिक स्टैमिना और एनर्जी में बहुत फर्क महसूस होता है। अब मैं शाम को भी फ्रेश रहता हूँ।",
      verified: true,
      avatarColor: "bg-emerald-600"
    },
    {
      id: "test_2",
      name: "अमित शर्मा",
      age: 35,
      city: "मुंबई",
      rating: 5,
      text: "सॉफ्टवेयर इंजीनियर होने के नाते 10-12 घंटे कंप्यूटर के सामने बैठना पड़ता था। मानसिक थकान इतनी होती थी कि रात को मूड खराब ही रहता था। इसके प्रयोग के 15 दिनों बाद ही मेरी लाइफ में कमाल का बदलाव आया। शारीरिक कमजोरी दूर हो गई है, स्टैमिना बढ़िया है।",
      verified: true,
      avatarColor: "bg-amber-600"
    },
    {
      id: "test_3",
      name: "कमलजीत सिंह",
      age: 48,
      city: "चंडीगढ़",
      rating: 5,
      text: "उम्र के इस पड़ाव में स्टैमिना और ताकत कम होना आम बात है, लेकिन मैं थकना नहीं चाहता था। मैंने बहुत से प्रोडक्ट्स ट्राई किए पर कोई असर नहीं हुआ। Aarogya Night Gold के हर्बल फार्मूले ने मुझे पूरी संतुष्टि दी है। यह पूरी तरह नेचुरल है और कोई साइड इफ़ेक्ट नहीं है।",
      verified: true,
      avatarColor: "bg-teal-600"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#05140e] border-t border-white/10 text-white relative" id="testimonials">
      <div className="absolute top-10 right-10 w-48 h-48 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[#FF9933] font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs bg-white/5 px-4 py-2 rounded-full border border-white/10">
            संतुष्ट ग्राहकों की ज़ुबानी (Customer Stories)
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white mt-5 leading-tight font-bold">
            Loved by Thousands of <br />
            <span className="text-[#D4AF37] italic">Health-Conscious Men</span>
          </h2>
          <p className="text-sm md:text-base text-zinc-300 mt-4 leading-relaxed font-sans opacity-95">
            हम हमारे ग्राहकों की गोपनीयता (privacy) का पूरा सम्मान करते हैं। यहाँ साझा किए गए रिव्यूज़ हमारे असली कस्टमर्स के वास्तविक अनुभव हैं।
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 hover:border-[#D4AF37]/35 hover:bg-white/10 transition-all flex flex-col justify-between group relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.01 }}
            >
              {/* Star Ratings */}
              <div>
                <div className="flex gap-1.5 text-[#D4AF37] mb-4 items-center">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-[#D4AF37]" />
                  ))}
                </div>

                {/* Main feedback quotes */}
                <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6 font-sans italic border-l-2 border-[#D4AF37]/30 pl-4 opacity-95">
                  "{review.text}"
                </p>
              </div>

              {/* Profile Card Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Initials Avatar */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm ${review.avatarColor}`}>
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="text-sm md:text-base font-bold text-white flex items-center gap-1.5">
                      {review.name}
                      {review.verified && (
                        <CheckCircle className="w-4 h-4 text-emerald-450 fill-black flex-shrink-0" />
                      )}
                    </h4>
                    <span className="text-[11px] text-zinc-400 font-mono">
                      {review.age} वर्ष, {review.city}
                    </span>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold text-[#D4AF37] bg-[#D4AF37]/15 px-2.5 py-1 rounded border border-[#D4AF37]/25 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" /> Verified
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Global summary count */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
            <span className="text-zinc-300 font-medium">
              लगभग <strong className="text-white">45,180+</strong> भारतीय पुरुषों ने इस दिनचर्या को अपनाया है।
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
