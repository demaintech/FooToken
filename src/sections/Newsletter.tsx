import { useEffect, useState, useRef } from 'react';
import { Send, Check } from 'lucide-react';

export default function Newsletter() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-foo-green/10 via-transparent to-foo-green/10" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className={`glass-card rounded-3xl p-8 lg:p-12 text-center transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Receive the latest <br />
            <span className="text-foo-green">updates to your inbox</span>
          </h2>
          
          <p className="text-foo-text-secondary mb-8 max-w-md mx-auto">
            Stay updated with the latest news, updates, and exclusive offers from Foo Token.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full px-6 py-4 bg-foo-dark/50 border border-foo-border rounded-xl text-white placeholder:text-foo-text-secondary focus:outline-none focus:border-foo-green focus:ring-2 focus:ring-foo-green/20 transition-all"
                disabled={isSubmitted}
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitted}
              className={`px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                isSubmitted
                  ? 'bg-foo-green text-white'
                  : 'bg-foo-green text-white hover:bg-foo-green-light hover:shadow-glow'
              }`}
            >
              {isSubmitted ? (
                <>
                  <Check size={20} />
                  Subscribed
                </>
              ) : (
                <>
                  Subscribe
                  <Send size={18} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
