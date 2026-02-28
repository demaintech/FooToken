import { Twitter, Facebook, Instagram, Github } from 'lucide-react';

const footerLinks = {
  'Foo Token': [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Validators', href: '#validator' },
    { name: 'Developers', href: '#developer' },
    { name: 'Community', href: '#community' },
  ],
  'Technology': [
    { name: 'Documentation', href: '#' },
    { name: 'Reverse', href: '#' },
    { name: 'Security Audits', href: '#' },
    { name: 'White Papers', href: '#' },
    { name: 'Public Sectors', href: '#' },
  ],
  'Resource': [
    { name: 'Press', href: '#' },
    { name: 'Events', href: '#' },
    { name: 'Foo Token Kit', href: '#' },
    { name: 'Ecosystem Foo Token', href: '#' },
    { name: 'FAQ', href: '#' },
    { name: 'Term of Use', href: '#' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github, href: '#', label: 'Github' },
];

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-8 border-t border-foo-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <a href="#" className="inline-block mb-4">
              <span className="text-foo-green font-bold text-2xl">fooToken</span>
            </a>
            <p className="text-foo-text-secondary text-sm leading-relaxed max-w-sm mb-6">
              Foo Token is a global payments infrastructure built for mobile. Buy or Sell 
              will be easier with Foo Token Exchange.
            </p>
            
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-foo-card flex items-center justify-center text-foo-text-secondary hover:text-foo-green hover:bg-foo-green/10 transition-all"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-foo-text-secondary hover:text-foo-green transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-foo-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foo-text-secondary">
            Foo Token &copy; {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-foo-text-secondary hover:text-foo-green transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-foo-text-secondary hover:text-foo-green transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
