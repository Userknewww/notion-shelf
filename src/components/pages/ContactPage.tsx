import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const mailtoLink = `mailto:support@luxlairs.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    
    window.location.href = mailtoLink;
    setSubmitted(true);
    
    // Reset form after a delay
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-32 pb-24">
        <div className="max-w-4xl mx-auto px-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 font-paragraph text-base text-primary hover:text-primary/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-6">
                Get in Touch
              </h1>
              
              <p className="font-paragraph text-lg text-foreground/80 mb-8">
                Have questions about the Private Professional Command Center? Need help with your purchase? We're here to assist you.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl text-foreground mb-2">Email Support</h3>
                    <a 
                      href="mailto:support@luxlairs.com"
                      className="font-paragraph text-base text-primary hover:text-primary/80 transition-colors"
                    >
                      support@luxlairs.com
                    </a>
                    <p className="font-paragraph text-sm text-foreground/60 mt-2">
                      We typically respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="bg-secondary p-6 rounded-lg">
                  <h3 className="font-heading text-xl text-foreground mb-3">
                    Common Questions
                  </h3>
                  <ul className="space-y-2 font-paragraph text-base text-foreground/80">
                    <li>• Product delivery and access issues</li>
                    <li>• Setup and customization help</li>
                    <li>• Refund requests</li>
                    <li>• Technical support</li>
                    <li>• General inquiries</li>
                  </ul>
                </div>

                <div className="bg-secondary p-6 rounded-lg">
                  <h3 className="font-heading text-xl text-foreground mb-3">
                    Business Information
                  </h3>
                  <p className="font-paragraph text-base text-foreground/80">
                    <strong>LuxLairs LLC</strong>
                    <br />
                    Professional Notion Templates
                    <br />
                    for Service Professionals
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-secondary p-8 rounded-lg">
                <h2 className="font-heading text-3xl text-foreground mb-6">
                  Send Us a Message
                </h2>

                {submitted ? (
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 text-center">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-primary" />
                    </div>
                    <p className="font-paragraph text-lg text-foreground/80">
                      Your email client will open with your message. Thank you for contacting us!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block font-paragraph text-base text-foreground mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-background border-border-gray"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block font-paragraph text-base text-foreground mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-background border-border-gray"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block font-paragraph text-base text-foreground mb-2">
                        Subject *
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-background border-border-gray"
                        placeholder="How can we help?"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block font-paragraph text-base text-foreground mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-background border-border-gray min-h-[150px]"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-paragraph text-base py-6 rounded-lg font-bold transition-all"
                    >
                      Send Message
                    </Button>

                    <p className="font-paragraph text-sm text-foreground/60 text-center">
                      This will open your email client with your message pre-filled
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
