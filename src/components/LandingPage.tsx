import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Heart, TrendingUp, ArrowRight, CheckCircle, Users, Globe } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onExplore: () => void;
}

export default function LandingPage({ onGetStarted, onExplore }: LandingPageProps) {
  const slides = [
    {
      title: "Millions need help. But trust is missing.",
      description: "Traditional aid systems often lack transparency. We bridge the gap with AI-verified requests and real-time tracking.",
      icon: <Users className="w-12 h-12 text-[#FF9933]" />,
      bg: "bg-[#002147]"
    },
    {
      title: "TrustAid+ ensures verified, transparent aid.",
      description: "Every request is analyzed by advanced AI to ensure authenticity. Your donations go exactly where they are needed.",
      icon: <ShieldCheck className="w-12 h-12 text-[#138808]" />,
      bg: "bg-[#003366]"
    },
    {
      title: "AI-powered trust. Real-time tracking.",
      description: "Monitor the impact of your contribution with our live fund usage timeline. See the change you make, as it happens.",
      icon: <TrendingUp className="w-12 h-12 text-[#FF9933]" />,
      bg: "bg-[#002147]"
    }
  ];

  const [currentSlide, setCurrentSlide] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section with Slides */}
      <div className="relative h-[600px] overflow-hidden">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentSlide === index ? 1 : 0 }}
            transition={{ duration: 1 }}
            className={`absolute inset-0 ${slide.bg} flex items-center justify-center text-white p-8`}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg width="100%" height="100%" className="text-white">
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>

            <div className="max-w-4xl text-center relative z-10">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: currentSlide === index ? 0 : 20, opacity: currentSlide === index ? 1 : 0 }}
                transition={{ delay: 0.5 }}
                className="flex justify-center mb-8"
              >
                <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md border border-white/20">
                  {slide.icon}
                </div>
              </motion.div>
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: currentSlide === index ? 0 : 20, opacity: currentSlide === index ? 1 : 0 }}
                transition={{ delay: 0.7 }}
                className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
              >
                {slide.title}
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: currentSlide === index ? 0 : 20, opacity: currentSlide === index ? 1 : 0 }}
                transition={{ delay: 0.9 }}
                className="text-xl text-slate-300 mb-10 leading-relaxed"
              >
                {slide.description}
              </motion.p>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: currentSlide === index ? 0 : 20, opacity: currentSlide === index ? 1 : 0 }}
                transition={{ delay: 1.1 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button
                  onClick={onGetStarted}
                  className="px-8 py-4 bg-[#FF9933] text-[#002147] font-bold rounded-2xl hover:bg-[#e68a2e] transition-all flex items-center justify-center gap-2 shadow-xl"
                >
                  Get Started <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={onExplore}
                  className="px-8 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-all border border-white/20 backdrop-blur-md"
                >
                  Explore Requests
                </button>
              </motion.div>
            </div>
          </motion.div>
        ))}
        
        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${currentSlide === i ? "bg-[#FF9933] w-8" : "bg-white/30"}`}
            />
          ))}
        </div>
      </div>

      {/* Trust Section */}
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why TrustAid+?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We combine cutting-edge AI with human verification to create the most transparent aid network in the country.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "AI Verification",
                desc: "Every request is scanned for fraud, emotional manipulation, and consistency by our Gemini-powered AI.",
                icon: <ShieldCheck className="w-8 h-8 text-[#002147]" />
              },
              {
                title: "Real-time Impact",
                desc: "See exactly how your funds are used with step-by-step updates and visual progress tracking.",
                icon: <TrendingUp className="w-8 h-8 text-[#138808]" />
              },
              {
                title: "Government Grade",
                desc: "Built with the security and transparency standards required for national-level aid distribution.",
                icon: <Globe className="w-8 h-8 text-[#FF9933]" />
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
                <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Impact Stats */}
      <div className="py-20 bg-[#002147] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-[#FF9933] mb-2">₹2.4Cr+</p>
              <p className="text-sm text-slate-400 uppercase tracking-widest">Funds Raised</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#FF9933] mb-2">1,200+</p>
              <p className="text-sm text-slate-400 uppercase tracking-widest">Lives Impacted</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#FF9933] mb-2">98%</p>
              <p className="text-sm text-slate-400 uppercase tracking-widest">Trust Score</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#FF9933] mb-2">15K+</p>
              <p className="text-sm text-slate-400 uppercase tracking-widest">Verified Donors</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-slate-50 rounded-[40px] p-12 md:p-20 border border-slate-100">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Ready to make an impact?</h2>
            <p className="text-xl text-slate-600 mb-10">Join thousands of donors who trust our platform for transparent and verified aid.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="px-10 py-4 bg-[#002147] text-white font-bold rounded-2xl hover:bg-[#003366] transition-all shadow-xl"
              >
                Join the Network
              </button>
              <button
                onClick={onExplore}
                className="px-10 py-4 bg-white text-[#002147] font-bold rounded-2xl hover:bg-slate-50 transition-all border border-slate-200"
              >
                Browse All Cases
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Footer for Landing */}
      <footer className="py-12 border-t border-slate-100 text-center text-slate-400 text-sm">
        <p>© 2026 TrustAid+ | AI-Powered Verified Aid Network</p>
      </footer>
    </div>
  );
}
