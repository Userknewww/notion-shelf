import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    if (window.location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border-gray">
      <div className="max-w-[100rem] mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            onClick={handleHomeClick}
            className="font-heading text-2xl text-foreground font-bold hover:text-primary transition-colors"
          >
            LuxLairs
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              onClick={handleHomeClick}
              className="font-paragraph text-base text-foreground hover:text-primary transition-colors"
            >
              Home
            </Link>
            <button
              onClick={() => scrollToSection('product')}
              className="font-paragraph text-base text-foreground hover:text-primary transition-colors"
            >
              Product
            </button>
            <button
              onClick={() => scrollToSection('pricing')}
              className="font-paragraph text-base text-foreground hover:text-primary transition-colors"
            >
              Pricing
            </button>
            <Link 
              to="/terms" 
              className="font-paragraph text-base text-foreground hover:text-primary transition-colors"
            >
              Terms
            </Link>
            <Link 
              to="/refund-policy" 
              className="font-paragraph text-base text-foreground hover:text-primary transition-colors"
            >
              Refund Policy
            </Link>
            <Link 
              to="/contact" 
              className="font-paragraph text-base text-foreground hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-6 border-t border-border-gray">
            <div className="flex flex-col gap-4">
              <Link 
                to="/" 
                onClick={handleHomeClick}
                className="font-paragraph text-base text-foreground hover:text-primary transition-colors py-2"
              >
                Home
              </Link>
              <button
                onClick={() => scrollToSection('product')}
                className="font-paragraph text-base text-foreground hover:text-primary transition-colors py-2 text-left"
              >
                Product
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="font-paragraph text-base text-foreground hover:text-primary transition-colors py-2 text-left"
              >
                Pricing
              </button>
              <Link 
                to="/terms" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-paragraph text-base text-foreground hover:text-primary transition-colors py-2"
              >
                Terms
              </Link>
              <Link 
                to="/refund-policy" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-paragraph text-base text-foreground hover:text-primary transition-colors py-2"
              >
                Refund Policy
              </Link>
              <Link 
                to="/contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-paragraph text-base text-foreground hover:text-primary transition-colors py-2"
              >
                Contact
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
