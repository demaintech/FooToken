import { useEffect, useState, useRef } from 'react';
import { Blocks, ArrowLeftRight, Users, Leaf, Clock } from 'lucide-react';

const stats = [
  { 
    value: 8900000, 
    label: 'Total Blocks', 
    icon: Blocks,
    format: (v: number) => v.toLocaleString()
  },
  { 
    value: 8420000, 
    label: 'Total Transactions', 
    icon: ArrowLeftRight,
    format: (v: number) => v.toLocaleString()
  },
  { 
    value: 674288, 
    label: 'Total Addresses', 
    icon: Users,
    format: (v: number) => v.toLocaleString()
  },
  { 
    value: 3000.86, 
    label: 'Carbon Tons Offsets', 
    icon: Leaf,
    format: (v: number) => v.toLocaleString()
  },
  { 
    value: 10, 
    label: 'Block Time', 
    icon: Clock,
    format: (v: number) => `${v}s`
  },
];

function AnimatedCounter({ value, format, isVisible }: { value: number; format: (v: number) => string; isVisible: boolean }) {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!isVisible) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [value, isVisible]);
  
  return <span>{format(count)}</span>;
}

export default function PlatformStats() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Platform <span className="text-foo-green">Stats</span>
          </h2>
          <div className="w-20 h-1 bg-foo-green mx-auto rounded-full" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`group relative glass-card rounded-xl p-6 text-center hover-lift transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-xl bg-foo-green/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-foo-green/10 text-foo-green mb-4 group-hover:bg-foo-green/20 transition-colors">
                    <Icon size={24} />
                  </div>
                  
                  <div className="text-2xl lg:text-3xl font-bold text-white mb-2 group-hover:text-foo-green transition-colors">
                    <AnimatedCounter value={stat.value} format={stat.format} isVisible={isVisible} />
                  </div>
                  
                  <p className="text-sm text-foo-text-secondary">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
