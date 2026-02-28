import { useEffect, useState, useRef } from 'react';
import { Check, FileText, DollarSign, Euro, Coins } from 'lucide-react';

const features = [
  { text: 'Read Foo Token White Paper', icon: FileText },
  { text: 'Foo Token Dollars (fUSD)', icon: DollarSign },
  { text: 'Foo Token EURO (fEUR)', icon: Euro },
  { text: 'Foo Token Rupiah (fIDR)', icon: Coins },
];

export default function GlobalAssets() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-foo-green/10 rounded-full blur-[150px] -translate-y-1/2" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Global digital assets <br />
            <span className="text-foo-green">powered by Foo Token</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Currency Conversion UI */}
          <div 
            className={`relative transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-foo-green/10 rounded-3xl blur-2xl" />
              
              {/* Conversion Card */}
              <div className="relative glass-card rounded-3xl p-6 lg:p-8">
                {/* From Section */}
                <div className="mb-4">
                  <label className="text-sm text-foo-text-secondary mb-2 block">From</label>
                  <div className="flex items-center gap-4 bg-foo-dark/50 rounded-xl p-4 border border-foo-border">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-white">$ 10,200</span>
                    </div>
                    <div className="ml-auto flex items-center gap-2 px-3 py-1 bg-foo-border/50 rounded-lg">
                      <span className="text-foo-green font-medium">USD</span>
                    </div>
                  </div>
                  <p className="text-xs text-foo-text-secondary mt-1">1 USD = 0.9238 EUR</p>
                </div>

                {/* Arrow */}
                <div className="flex justify-center -my-2 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-foo-green flex items-center justify-center shadow-glow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M12 5v14M19 12l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {/* To Section */}
                <div className="mt-4">
                  <label className="text-sm text-foo-text-secondary mb-2 block">To</label>
                  <div className="flex items-center gap-4 bg-foo-dark/50 rounded-xl p-4 border border-foo-border">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-white">€ 8,653.03</span>
                    </div>
                    <div className="ml-auto flex items-center gap-2 px-3 py-1 bg-foo-border/50 rounded-lg">
                      <span className="text-foo-green font-medium">EUR</span>
                    </div>
                  </div>
                  <p className="text-xs text-foo-text-secondary mt-1">1 EUR = 1.177432 US</p>
                </div>

                {/* Foo Dollar Badge */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-foo-green flex items-center justify-center">
                    <DollarSign size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Foo Dollar</p>
                    <p className="text-xs text-foo-text-secondary">Stablecoin</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div 
            className={`space-y-8 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                fUSD, fEUR & fIDR
              </h3>
              <p className="text-foo-text-secondary leading-relaxed">
                Named for the currencies they follow, Foo Token Dollars (fUSD), Foo Token Euro (fEUR) 
                and Foo Token Rupiah (fIDR) are stable token that allow you to share value faster, 
                cheaper and more easily on your mobile phone.
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.text}
                    className={`flex items-center gap-4 group transition-all duration-500 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                    }`}
                    style={{ transitionDelay: `${500 + index * 100}ms` }}
                  >
                    <div className="w-6 h-6 rounded-full bg-foo-green/20 flex items-center justify-center group-hover:bg-foo-green/30 transition-colors">
                      <Check size={14} className="text-foo-green" />
                    </div>
                    <div className="flex items-center gap-3">
                      <Icon size={18} className="text-foo-text-secondary group-hover:text-foo-green transition-colors" />
                      <span className="text-foo-text group-hover:text-white transition-colors">{feature.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
