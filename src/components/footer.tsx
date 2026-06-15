import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-brand-primary text-white pt-16 pb-8 border-t border-brand-primary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          <div className="md:col-span-1">
            <Link href="#" className="flex flex-col mb-4">
              <span className="font-heading text-2xl font-bold text-white leading-tight">
                Debt Guardian
              </span>
              <span className="text-[10px] tracking-widest text-brand-secondary font-medium uppercase">
                Legal Consultancy
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Expert legal protection for individuals facing debt distress, recovery harassment, and unfair banking practices across India.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-secondary hover:text-white transition-colors" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-secondary hover:text-white transition-colors" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-secondary hover:text-white transition-colors" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-secondary hover:text-white transition-colors" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-brand-secondary">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-white/70 hover:text-white text-sm transition-colors">Home</Link></li>
              <li><Link href="#services" className="text-white/70 hover:text-white text-sm transition-colors">Services</Link></li>
              <li><Link href="#process" className="text-white/70 hover:text-white text-sm transition-colors">How It Works</Link></li>
              <li><Link href="#testimonials" className="text-white/70 hover:text-white text-sm transition-colors">Success Stories</Link></li>
              <li><Link href="#contact" className="text-white/70 hover:text-white text-sm transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-brand-secondary">Services</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-white/70 hover:text-white text-sm transition-colors">Debt Negotiation</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white text-sm transition-colors">One-Time Settlement</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white text-sm transition-colors">Harassment Protection</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white text-sm transition-colors">Credit Card Relief</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white text-sm transition-colors">Credit Recovery</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading text-lg font-bold mb-4 text-brand-secondary">Contact</h4>
            <ul className="space-y-3">
              <li className="text-white/70 text-sm">
                <span className="block text-white font-medium mb-1">Office:</span>
                123 Legal Avenue, Block B<br />
                New Delhi, India 110001
              </li>
              <li className="text-white/70 text-sm mt-4">
                <span className="block text-white font-medium mb-1">Phone:</span>
                +91 9999 999 999
              </li>
              <li className="text-white/70 text-sm mt-4">
                <span className="block text-white font-medium mb-1">Email:</span>
                help@debtguardian.in
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Debt Guardian Legal Consultancy. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-white/50 hover:text-white text-xs transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-white/50 hover:text-white text-xs transition-colors">Terms of Service</Link>
            <Link href="#" className="text-white/50 hover:text-white text-xs transition-colors">Disclaimer</Link>
          </div>
        </div>
        
        <div className="mt-8 text-center text-[10px] text-white/30 max-w-4xl mx-auto">
          Disclaimer: Debt Guardian is a legal consultancy firm. The information provided on this website does not constitute formal legal advice until an attorney-client relationship is explicitly established through a signed agreement. Results may vary depending on individual circumstances and creditor policies.
        </div>
      </div>
    </footer>
  );
}
