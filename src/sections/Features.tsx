import { useEffect, useState, useRef } from 'react';
import { Smartphone, Send, Shield, ArrowRight } from 'lucide-react';

const features = [
  {
    title: 'Mobile',
    description: 'Hyper-efficient light client and full node incentives allowing for scalability to 6 billion smartphones.',
    icon: Smartphone,
    image: '/small-phone.png',
  },
  {
    title: 'Usable',
    description: 'Users can easily send currency to any mobile number, enabled by Foo Token decentralized phone.',
    icon: Send,
    image: '/platform-phone.png',
  },
  {
    title: 'Stable',
    description: 'Growing family of native stablecoins, like Foo Token Dollars, which follow the value of fiat.',
    icon: Shield,
    image: '/small-phone.png',
  },
];

export default function Features() {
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
    <section ref={sectionRef} id="about" className="relative py-20 lg:py-28">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-foo-green/5 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            The Platform for <span className="text-foo-green">Mobile DeFi</span>
          </h2>
          <p className="text-foo-text-secondary max-w-2xl mx-auto">
            Experience the future of decentralized finance, optimized for mobile devices
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative glass-card rounded-2xl overflow-hidden hover-lift transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Card Content */}
                <div className="p-6 lg:p-8">
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-foo-green/10 text-foo-green mb-6 group-hover:bg-foo-green/20 group-hover:scale-110 transition-all duration-300">
                    <Icon size={28} />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-foo-green transition-colors">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-foo-text-secondary text-sm leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  
                  {/* Learn More Link */}
                  <a 
                    href="#" 
                    className="inline-flex items-center gap-2 text-foo-green text-sm font-medium hover:gap-3 transition-all"
                  >
                    Learn More
                    <ArrowRight size={16} />
                  </a>
                </div>
                
                {/* Phone Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-foo-card to-transparent z-10" />
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500"
                  />
                </div>
                
                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-2xl border border-foo-green/0 group-hover:border-foo-green/30 transition-colors duration-300" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
