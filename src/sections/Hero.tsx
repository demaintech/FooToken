import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const phoneRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!phoneRef.current) return;
      const rect = phoneRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateX = (e.clientY - centerY) / 30;
      const rotateY = (centerX - e.clientX) / 30;
      setMousePosition({ x: rotateY, y: rotateX });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen pt-20 lg:pt-24 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-foo-dark via-foo-dark to-foo-green/5" />
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-foo-green/5 rounded-full blur-[150px]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Global payments{' '}
              <span className="text-foo-green">infrastructure</span> built for mobile
            </h1>
            
            <p className="text-lg text-foo-text-secondary max-w-xl leading-relaxed">
              Thousands of organizations and individuals are developing, growing, and governing Foo Token, 
              an open-source platform that enables anyone to build borderless applications.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="group relative px-8 py-4 bg-foo-green text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-glow-lg hover:scale-105">
                <span className="relative z-10 flex items-center gap-2">
                  Start Building
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-foo-green to-foo-green-light opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>

            {/* Partner Logos */}
            <div className="pt-8">
              <p className="text-sm text-foo-text-secondary mb-4">Trusted by industry leaders</p>
              <div className="flex flex-wrap items-center gap-6 lg:gap-8 opacity-60">
                <span className="text-white font-semibold text-lg">coinbase</span>
                <span className="text-white font-semibold text-lg">CoinMarketCap</span>
                <span className="text-white font-bold text-lg tracking-wider">BINANCE</span>
                <span className="text-white font-bold text-lg tracking-wider">INDODAX</span>
              </div>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div 
            ref={phoneRef}
            className={`relative flex justify-center lg:justify-end transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            style={{
              perspective: '1000px',
            }}
          >
            <div
              className="relative animate-float"
              style={{
                transform: `rotateX(${mousePosition.y}deg) rotateY(${mousePosition.x}deg)`,
                transition: 'transform 0.1s ease-out',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-foo-green/20 rounded-[3rem] blur-3xl scale-110" />
              
              {/* Phone Image */}
              <img
                src="/hero-phone.png"
                alt="Foo Token Mobile App"
                className="relative w-[280px] sm:w-[320px] lg:w-[380px] drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
