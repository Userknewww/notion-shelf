import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-foreground text-primary-foreground py-16">
      <div className="max-w-[100rem] mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="font-heading text-2xl mb-4">LuxLairs LLC</h3>
            <p className="font-paragraph text-base text-primary-foreground/80 mb-4">
              Professional Notion Templates for Service Professionals
            </p>
            <div className="flex items-center gap-2 text-primary-foreground/80">
              <Mail className="w-5 h-5" />
              <a 
                href="mailto:support@luxlairs.com" 
                className="font-paragraph text-base hover:text-primary-foreground transition-colors"
              >
                support@luxlairs.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-3">
              <Link 
                to="/" 
                className="font-paragraph text-base text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/terms" 
                className="font-paragraph text-base text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Terms of Service
              </Link>
              <Link 
                to="/refund-policy" 
                className="font-paragraph text-base text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Refund Policy
              </Link>
              <Link 
                to="/privacy-policy" 
                className="font-paragraph text-base text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Privacy Policy
              </Link>
              <Link 
                to="/contact" 
                className="font-paragraph text-base text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Legal Notice */}
          <div>
            <h4 className="font-heading text-xl mb-4">Important Notice</h4>
            <p className="font-paragraph text-sm text-primary-foreground/80 leading-relaxed">
              This is a digital product. No physical items will be shipped. All purchases are delivered instantly via email. Secure payments are processed by Stripe.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <p className="font-paragraph text-sm text-center text-primary-foreground/60">
            © {new Date().getFullYear()} LuxLairs LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
