import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";
import { FAQItem } from "../types";

export const FAQAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>("faq_1");

  const faqs: FAQItem[] = [
    {
      id: "faq_1",
      question: "क्या Aarogya Night Gold पूरी तरह आयुर्वेदिक और सुरक्षित है?",
      answer: "हाँ, यह 100% शुद्ध आयुर्वेदिक और सुरक्षित फार्मूला है। इसमें हिमालयन शुद्ध शिलाजीत, कश्मीरी केसर, अश्वगंधा और सफेद मूसली के प्राकृतिक अर्क (pure extracts) मिलाए गए हैं। इसे GMP सर्टिफाइड लैब में तैयार किया गया है और इसका कोई साइड-इफेक्ट (side-effects) नहीं है।"
    },
    {
      id: "faq_2",
      question: "इसका सेवन कैसे करना चाहिए (How to use)?",
      answer: "बेहतर परिणामों के लिए रोजाना रात को सोने से आधे घंटे पहले 1 कैप्सूल गुनगुने दूध या सादे पानी के साथ लें। नियमित तौर पर कम से कम 30-45 दिनों तक इसका उपयोग करने से शरीर में ऊर्जा, ताकत और जोश का स्थाई संचार होने लगता है।"
    },
    {
      id: "faq_3",
      question: "क्या इसका उपयोग करना और सफर में साथ ले जाना सुविधाजनक है?",
      answer: "हाँ, Aarogya Night Gold प्रीमियम कैप्सूल फॉर्म में आता है जिसे एयरटाइट मजबूत कांच की बोतल में पैक किया गया है। आप इसे आसानी से अपने ऑफिस बैग, ट्रेवल किट या जेब में रखकर कहीं भी ले जा सकते हैं।"
    },
    {
      id: "faq_4",
      question: "क्या मैं खरीदने या ऑर्डर करने से पहले डॉक्टर से बात कर सकता हूँ?",
      answer: "बिल्कुल! हमारा मुख्य उद्देश्य आपकी सेहत सुधारना है। आप ऊपर दिए गए 'निःशुल्क डॉक्टर परामर्श' फॉर्म को भरकर या सीधे कॉल/WhatsApp बटन दबाकर हमारे सर्टिफाइड आयुर्वेदिक विशेषज्ञ से बिल्कुल फ्री में पर्सनल सलाह ले सकते हैं।"
    },
    {
      id: "faq_5",
      question: "क्या मेरी बीमारी और डॉक्टर से की गई बातचीत गुप्त रखी जाएगी?",
      answer: "हाँ, 100% गोपनीयता की गारंटी! हम आपके स्वास्थ्य विवरण का पूरा सम्मान करते हैं। आपकी बातचीत पूरी तरह सुरक्षित है और जब ऑर्डर भेजा जाता है, तो उस कूरियर पैकेट पर भी प्रोडक्ट का नाम या विवरण नहीं लिखा होता है (Discreet Packaging)."
    }
  ];

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-[#05140e] border-t border-white/10 text-white relative shadow-inner" id="faqs">
      <div className="absolute bottom-10 left-10 w-48 h-48 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs bg-white/5 px-4 py-2 rounded-full border border-white/10 inline-flex items-center gap-1.5 font-mono">
            आपके मन के सवाल (Frequently Asked Questions)
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-tight mt-5 leading-tight font-bold">
            Common Inquiries & Answers
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-zinc-350 mt-4 leading-relaxed font-sans opacity-95">
            यदि आपके मन में कोई अन्य आशंका है, तो उसे दूर करने के लिए हमारे त्वरित जवाब यहाँ पढ़ें।
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = faq.id === openId;
            return (
              <div 
                key={faq.id} 
                className={`bg-white/5 border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "border-[#D4AF37]/50 shadow-md shadow-black/30" : "border-white/10 hover:border-white/20"
                }`}
              >
                {/* Header */}
                <button
                  onClick={() => handleToggle(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 ${isOpen ? "text-[#D4AF37] animate-pulse" : "text-zinc-500"}`} />
                    <span className={`text-sm sm:text-base font-bold leading-snug ${isOpen ? "text-[#D4AF37]" : "text-zinc-200"}`}>
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-zinc-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? "transform rotate-180 text-[#D4AF37]" : ""}`} />
                </button>

                {/* Body (Animate with heights block check) */}
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 border-t border-white/10 pt-4 bg-white/5">
                    <p className="text-xs sm:text-sm md:text-base text-zinc-300 leading-relaxed font-sans font-medium pl-1 opacity-95">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Global Assurance tag below FAQ */}
        <div className="mt-12 bg-white/5 p-5 rounded-2xl border border-white/10 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <ShieldCheck className="w-6 h-6 text-[#D4AF37] flex-shrink-0 animate-pulse" />
          <p className="text-xs sm:text-sm font-semibold text-zinc-300 opacity-95">
            <strong>सुरक्षित परामर्श नीति (Full Privacy Shield):</strong> हम हिप्पोक्रेटीस और आयुर्वेदिक आचार संहिता के तहत आपकी हर पूछताछ को पूर्णतया प्राइवेट और एन्क्रिप्टेड रखते हैं।
          </p>
        </div>

      </div>
    </section>
  );
};
