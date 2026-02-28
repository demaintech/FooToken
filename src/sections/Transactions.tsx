import { useEffect, useState, useRef } from 'react';
import { ArrowRight, TrendingUp } from 'lucide-react';

const transactions = [
  { type: 'Swap ETH for Val', from: '0.19 ETH', to: '164.85 VAL', value: '$264.39', positive: true },
  { type: 'Swap ETH for USDC', from: '73.888 USDC', to: '28.83 ETH', value: '$74.01k', positive: true },
  { type: 'Swap MATIC for ETH', from: '36.724 MATIC', to: '28.83 ETH', value: '$74.39k', positive: true },
  { type: 'Swap ETH for SHIB', from: '1,254,624 SHIB', to: '0 ETH', value: '$11.08', positive: false },
];

export default function Transactions() {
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
    <section ref={sectionRef} className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div 
            className={`space-y-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Foo <span className="text-foo-green">Token</span>
            </h2>
            
            <p className="text-foo-text-secondary leading-relaxed max-w-lg">
              Foo Token is a utility and governance asset for the Foo Token community, which has a 
              fixed supply and variable value. With Foo Token, you can help shape the direction of 
              the Foo Token Platform.
            </p>
            
            <a 
              href="#" 
              className="inline-flex items-center gap-2 text-foo-green font-medium hover:gap-3 transition-all group"
            >
              Learn More
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-white">$10,020</span>
                  <TrendingUp size={18} className="text-foo-green" />
                </div>
                <p className="text-sm text-foo-text-secondary">Current Price</p>
              </div>
              <div className="w-px h-12 bg-foo-border" />
              <div>
                <span className="text-2xl font-bold text-foo-green">+12%</span>
                <p className="text-sm text-foo-text-secondary">24h Change</p>
              </div>
            </div>
          </div>

          {/* Right - Transaction List */}
          <div 
            className={`relative transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Transactions</h3>
              
              <div className="space-y-4">
                {transactions.map((tx, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-4 rounded-xl bg-foo-dark/50 border border-foo-border/50 hover:border-foo-green/30 transition-all duration-300 group ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="flex items-center gap-4">
                      {/* Token Icons */}
                      <div className="flex -space-x-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 border-2 border-foo-card" />
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-teal-500 border-2 border-foo-card" />
                      </div>
                      
                      <div>
                        <p className="text-white font-medium text-sm">{tx.type}</p>
                        <p className="text-xs text-foo-text-secondary">
                          {tx.from} = {tx.to}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className={`font-medium ${tx.positive ? 'text-foo-green' : 'text-red-400'}`}>
                        {tx.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
