import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, PhoneCall, Check, User, Clock, Award, Star, MessageSquare } from "lucide-react";

export const ExpertConsultation: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [countdown, setCountdown] = useState<number>(15);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (formSubmitted && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 60000); // Reduce every minute
    }
    return () => clearInterval(interval);
  }, [formSubmitted, countdown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("कृपया अपना नाम भरें (Please enter your name)");
      return;
    }

    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setError("कृपया 10 अंकों का वैध मोबाइल नंबर दर्ज करें (Please enter a valid 10-digit number)");
      return;
    }

    // Success transition
    setFormSubmitted(true);
  };

  return (
    <section className="py-16 md:py-24 bg-[#05140e] text-white relative overflow-hidden border-t border-white/10" id="consultation">
      {/* Visual glowing effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FF9933]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs bg-white/5 px-4 py-2 rounded-full border border-white/10 font-mono">
            विशेषज्ञ डॉक्टर सलाह (Free Expert Consultation)
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-white mt-5 leading-tight font-bold">
            Guided by Ayurvedic <br />
            <span className="text-[#D4AF37] italic">Wellness Principles</span>
          </h2>
          <p className="text-sm md:text-base text-zinc-300 mt-4 leading-relaxed font-sans opacity-95">
            हमारी वैदिक शोध परिषद के प्रमाणित डॉक्टरों के द्वारा निःशुल्क पर्सनल एवं वैज्ञानिक कस्टमाइज्ड परामर्श प्राप्त करें। आपकी समस्या का समाधान पूर्ण गोपनीयता के साथ।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* LEFT: Doctor Authority Profile */}
          <div className="lg:col-span-15 bg-white/5 rounded-2xl border border-white/10 p-6 md:p-8 flex flex-col justify-between relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 rounded-full blur-xl pointer-events-none" />

            <div>
              {/* Doctor Avatar */}
              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-[#D4AF37] to-amber-700 flex items-center justify-center border-2 border-[#05140e] shadow-md">
                  <User className="w-8 h-8 text-white/90" />
                  {/* Active Online Indicator */}
                  <span className="absolute bottom-0.5 right-0.5 w-4 h-4 bg-emerald-400 rounded-full border-2 border-[#05140e] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 bg-emerald-900 rounded-full animate-ping" />
                  </span>
                </div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-white">
                    आचार्य डॉ. अनिल मिश्रा
                  </h4>
                  <p className="text-xs font-bold text-[#D4AF37] tracking-wider uppercase font-mono mt-0.5">
                    BAMS, MD - Ayurveda
                  </p>
                  <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-1 font-sans">
                    <Award className="w-3.5 h-3.5 text-[#D4AF37]" /> 15+ वर्ष का क्लीनिकल अनुभव
                  </p>
                </div>
              </div>

              {/* Bold Quote */}
              <p className="text-zinc-350 text-sm md:text-base italic leading-relaxed font-sans border-l-2 border-[#D4AF37]/45 pl-4 mb-6 opacity-95">
                "शारीरिक कमजोरी, थकान, कम सहनशक्ति और जीवन शक्ति में गिरावट एक स्वाभाविक समस्या है जो अक्सर गलत लाइफस्टाइल से पैदा होती है। आयुर्वेद में इसका इलाज केवल रासायनिक गोलियां नहीं, बल्कि शुद्ध औषधियों का सही मात्रा में नियमित सेवन है।"
              </p>

              {/* Authority list indicators */}
              <div className="space-y-3.5 pt-5 border-t border-white/10">
                {[
                  "100% गोपनीय और सुरक्षित (100% Confidential)",
                  "निःशुल्क पर्सनल आयुर्वेदिक डाइट सजेस्शन",
                  "बीमारी के मूल कारणों (root cause) पर काम करें"
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-zinc-200">
                    <Check className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Doctor Rating Badges */}
            <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center bg-white/5 p-3.5 rounded-lg border border-white/10">
              <div className="text-left">
                <p className="text-[10px] text-zinc-400 font-bold uppercase font-mono tracking-wider">Expert Status</p>
                <p className="text-xs font-bold text-emerald-400 font-mono flex items-center gap-1.5 mt-0.5">
                  ● Consultations Live Now
                </p>
              </div>
              <div className="flex flex-col items-end">
                <div className="flex gap-0.5 text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current text-[#D4AF37]" />)}
                </div>
                <span className="text-[10px] text-zinc-400 font-bold font-mono mt-1">4.9/5 Trust Rating</span>
              </div>
            </div>
          </div>

          {/* RIGHT: High-Converting Callback Form Card */}
          <div className="lg:col-span-7 bg-white/5 rounded-2xl border border-white/10 p-6 md:p-8 flex flex-col relative overflow-hidden">
            {/* Top gold line */}
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#FF9933]" />

            <div className="mb-6">
              <h3 className="text-xl md:text-2xl font-bold text-white font-serif italic">
                निःशुल्क डॉक्टर परामर्श (Request Call Back)
              </h3>
              <p className="text-xs md:text-sm text-zinc-400 mt-1.5 font-sans leading-relaxed">
                अपना विवरण दर्ज करें, हमारे स्वास्थ्य सलाहकार 15 मिनट के अंदर पूर्ण रूप से गोपनीय तरीके से आपसे कॉल पर संपर्क करेंगे।
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form
                  key="consultation-form"
                  onSubmit={handleSubmit}
                  className="space-y-45"
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Error Notification */}
                  {error && (
                    <div className="bg-red-950/40 border border-red-500/20 text-red-100 text-xs sm:text-sm p-3.5 rounded-xl flex items-start gap-2.5">
                      <ShieldAlert className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                      <div>{error}</div>
                    </div>
                  )}

                  {/* Input Fields */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest pl-1">
                      आपका नाम (Your Full Name) *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="जैसे: राजेश कुमार"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#05140e] border border-white/10 rounded-xl px-4 py-3.5 pl-10 text-[#D4AF37] placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37] transition-colors font-sans text-sm md:text-base font-medium"
                      />
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-zinc-500" />
                    </div>
                  </div>

                  <div className="space-y-1.5 mt-4">
                    <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest pl-1">
                      मोबाइल नंबर (WhatsApp / Call Mobile) *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="99XXXXXXXX (अपना 10 अंकों का नंबर)"
                        value={phone}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          setPhone(val);
                        }}
                        className="w-full bg-[#05140e] border border-white/10 rounded-xl px-4 py-3.5 pl-14 text-white placeholder-zinc-500 focus:outline-none focus:border-[#D4AF37] transition-colors font-mono tracking-wider text-sm md:text-base font-semibold"
                      />
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-zinc-500 font-mono">
                        +91
                      </span>
                    </div>
                  </div>

                  {/* Privacy Checklist */}
                  <div className="bg-[#05140e] border border-white/10 p-4 rounded-xl flex items-start gap-3 mt-4">
                    <input
                      type="checkbox"
                      id="privacy_check"
                      defaultChecked
                      disabled
                      className="mt-1 w-4 h-4 text-[#D4AF37] accent-[#D4AF37]"
                    />
                    <label htmlFor="privacy_check" className="text-[11px] sm:text-xs text-zinc-400 font-medium leading-relaxed select-none">
                      <strong>100% गोपनीयता की गारंटी (100% Privacy):</strong> मेरी जानकारी को गुप्त रखा जाएगा तथा कूरियर डिलीवरी भी बिना किसी उत्पाद नाम वाली पूरी तरह सील बंद वाइट कार्टन (discreet packaging) में की जाएगी।
                    </label>
                  </div>

                  {/* Call-to-Action Submit Button */}
                  <motion.button
                    type="submit"
                    className="w-full py-4 px-6 bg-gradient-to-r from-[#D4AF37] via-amber-400 to-[#D4AF37] hover:scale-[1.01] text-stone-950 font-black text-sm md:text-base uppercase tracking-widest rounded-xl shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 transform mt-5"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <PhoneCall className="w-5 h-5 animate-bounce" />
                    📞 मुझे मुफ्त कॉल करें (Call Me Free)
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="consultation-success"
                  className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-4 relative overflow-hidden"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", duration: 0.5 }}
                >
                  {/* Decorative Confetti Background glow */}
                  <div className="absolute inset-0 bg-radial from-emerald-500/10 via-transparent to-transparent opacity-60 pointer-events-none" />

                  {/* Animated Success ring */}
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37] border-4 border-[#05140e] text-[#05140e] flex items-center justify-center shadow-md animate-pulse font-black">
                    <Check className="w-9 h-9" />
                  </div>

                  <h4 className="text-xl md:text-2xl font-serif italic text-[#D4AF37] font-bold">
                    बहुत-बहुत धन्यवाद, {name}!
                  </h4>
                  <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-lg font-sans opacity-95">
                    आपकी कॉल रिक्वेस्ट हमारे सिस्टम में दर्ज कर ली गई है। आचार्य जी के स्वास्थ्य विशेषग्य आपके नंबर <strong>+91 {phone}</strong> पर अगले <strong className="text-white">15 मिनट</strong> में प्राइवेट कॉल करेंगे।
                  </p>

                  <div className="w-full bg-[#05140e] rounded-xl p-4 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                    <div className="flex items-center gap-2 text-zinc-400 text-xs sm:text-sm font-semibold">
                      <Clock className="w-5 h-5 text-[#D4AF37]" />
                      एक्सपर्ट कॉल लाइन सक्रिय कालखंड:
                    </div>
                    <div className="text-zinc-100 font-mono text-sm font-bold flex items-center gap-1.5 border border-white/10 bg-white/5 px-3 py-1 rounded-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      कॉल आने में: {countdown} मिनट
                    </div>
                  </div>

                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs text-zinc-400 hover:text-white underline underline-offset-4 cursor-pointer mt-2"
                  >
                    नया फॉर्म भरें (Submit another request)
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
