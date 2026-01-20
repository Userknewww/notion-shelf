// HPI 1.7-G
import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { CheckCircle2, Database, FileText, DollarSign, FolderKanban, AlertCircle, Users, Target, Gift, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PLACEHOLDER_IMAGE = "https://static.wixstatic.com/media/89cd31_7e6f0a6dbddc4010b9908f1e19e90988~mv2.png?originWidth=1600&originHeight=896";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const ParallaxImage = ({ className }: { className?: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-[120%] -mt-[10%]">
        <Image
          src={PLACEHOLDER_IMAGE}
          alt="Interface Preview"
          width={1200}
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
};

export default function HomePage() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-background font-paragraph text-foreground selection:bg-primary/20">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex items-center justify-center pt-32 pb-20 overflow-clip">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,122,255,0.03),transparent_70%)] pointer-events-none" />
        
        <div className="max-w-[120rem] mx-auto px-6 w-full relative z-10">
          <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border-gray/50 mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-medium text-foreground/70 tracking-wide uppercase">v2.0 Now Available</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl text-foreground mb-8 leading-[0.95] tracking-tight">
                Finally, A Client Management System That <span className="text-primary italic">Actually Works</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="font-paragraph text-xl md:text-2xl text-foreground/60 mb-12 max-w-3xl mx-auto leading-relaxed">
                The Complete Notion Template for Coaches, Consultants & Therapists Managing 5–50 Private Clients.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Button
                  onClick={() => scrollToSection('pricing')}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-8 rounded-full font-bold transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-1"
                >
                  Get Started – $97
                </Button>
                <Button
                  variant="outline"
                  onClick={() => scrollToSection('product')}
                  className="bg-transparent border-border-gray text-foreground hover:bg-secondary text-lg px-10 py-8 rounded-full font-medium transition-all"
                >
                  Explore Features
                </Button>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.5} className="mt-24 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border-gray/50 bg-white aspect-[16/9] max-w-6xl mx-auto transform perspective-1000 rotate-x-2">
              <Image
                src={PLACEHOLDER_IMAGE}
                alt="Command Center Dashboard"
                width={1600}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-20" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Problem Section - Sticky Scroll */}
      <section className="w-full bg-secondary/30 py-32 border-y border-border-gray/30">
        <div className="max-w-[120rem] mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
              <FadeIn>
                <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-6">
                  Sound Familiar?
                </h2>
                <p className="font-paragraph text-lg text-foreground/70 leading-relaxed mb-8">
                  Managing a private practice shouldn't feel like a chaotic juggling act. If you're nodding along to these challenges, you're ready for a better way.
                </p>
                <div className="h-1 w-24 bg-primary rounded-full" />
              </FadeIn>
            </div>

            <div className="lg:w-2/3 grid gap-8">
              {[
                {
                  icon: AlertCircle,
                  title: "Lost Client Information",
                  desc: "Scattered notes across multiple apps, emails, and documents. You waste time searching for basic client details when you need them most."
                },
                {
                  icon: Users,
                  title: "Missed Follow-ups",
                  desc: "Important client touchpoints slip through the cracks. No clear system to track who needs attention, when sessions are due, or what was discussed last time."
                },
                {
                  icon: DollarSign,
                  title: "Financial Chaos",
                  desc: "Invoices, payments, and expenses are disorganized. You're never quite sure of your actual revenue or who owes what until tax season hits."
                }
              ].map((item, idx) => (
                <FadeIn key={idx} delay={idx * 0.1}>
                  <div className="bg-background p-10 rounded-2xl border border-border-gray/50 hover:border-primary/30 transition-colors shadow-sm hover:shadow-md group">
                    <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-heading text-3xl text-foreground mb-4">{item.title}</h3>
                    <p className="font-paragraph text-lg text-foreground/60 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Introduction - Full Bleed */}
      <section id="product" className="w-full bg-background py-32 overflow-clip">
        <div className="max-w-[120rem] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <FadeIn>
              <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl text-foreground mb-8 leading-tight">
                Introducing: <br />
                <span className="text-primary">Private Professional</span> <br />
                Command Center
              </h2>
              <p className="font-paragraph text-xl text-foreground/70 mb-8 leading-relaxed max-w-xl">
                A complete, pre-built Notion template system designed specifically for independent professionals managing private clients.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border-gray/30">
                  <Database className="w-6 h-6 text-primary" />
                  <span className="font-medium">4 Interconnected Databases</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-secondary/30 rounded-lg border border-border-gray/30">
                  <Target className="w-6 h-6 text-primary" />
                  <span className="font-medium">Zero Setup Required</span>
                </div>
              </div>
            </FadeIn>
            
            <div className="relative h-[600px] w-full rounded-2xl overflow-hidden">
               <ParallaxImage className="absolute inset-0 w-full h-full" />
               <div className="absolute inset-0 bg-gradient-to-tr from-background/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* What's Included - Zig Zag Layout */}
      <section className="w-full bg-background pb-32">
        <div className="max-w-[120rem] mx-auto px-6">
          <FadeIn className="text-center mb-24">
            <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-6">What's Included</h2>
            <p className="text-xl text-foreground/60">Everything you need to run your practice smoothly.</p>
          </FadeIn>

          <div className="space-y-32">
            {/* Feature 1 */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeIn className="order-2 lg:order-1">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border-gray/50">
                  <Image src={PLACEHOLDER_IMAGE} alt="CRM Interface" className="w-full h-full object-cover" width={800} />
                </div>
              </FadeIn>
              <FadeIn className="order-1 lg:order-2">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                  <Database className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-4xl text-foreground mb-6">Client CRM Database</h3>
                <p className="font-paragraph text-lg text-foreground/70 mb-8 leading-relaxed">
                  Store all client information in one place: contact details, engagement status, service packages, important dates, and custom fields for your specific needs.
                </p>
                <ul className="space-y-4">
                  {['Complete client profiles', 'Status tracking & monitoring', 'Quick-view dashboard'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground/80">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>

            {/* Feature 2 */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeIn className="order-1">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-4xl text-foreground mb-6">Session Notes System</h3>
                <p className="font-paragraph text-lg text-foreground/70 mb-8 leading-relaxed">
                  Document every client interaction with structured note templates. Automatically linked to client records for instant context and history tracking.
                </p>
                <ul className="space-y-4">
                  {['Pre-formatted templates', 'Automatic date linking', 'Searchable history'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground/80">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn className="order-2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border-gray/50">
                  <Image src={PLACEHOLDER_IMAGE} alt="Notes Interface" className="w-full h-full object-cover" width={800} />
                </div>
              </FadeIn>
            </div>

            {/* Feature 3 */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeIn className="order-2 lg:order-1">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border-gray/50">
                  <Image src={PLACEHOLDER_IMAGE} alt="Finance Interface" className="w-full h-full object-cover" width={800} />
                </div>
              </FadeIn>
              <FadeIn className="order-1 lg:order-2">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                  <DollarSign className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-4xl text-foreground mb-6">Finance Tracker</h3>
                <p className="font-paragraph text-lg text-foreground/70 mb-8 leading-relaxed">
                  Manage your business finances with invoice tracking, payment records, and expense monitoring. See your revenue at a glance with automatic calculations.
                </p>
                <ul className="space-y-4">
                  {['Invoice & payment tracking', 'Expense categorization', 'Auto-revenue calculations'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground/80">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>

            {/* Feature 4 */}
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <FadeIn className="order-1">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                  <FolderKanban className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-4xl text-foreground mb-6">Project Management</h3>
                <p className="font-paragraph text-lg text-foreground/70 mb-8 leading-relaxed">
                  Organize client projects and deliverables with kanban boards, task lists, and deadline tracking. Keep everything moving forward efficiently.
                </p>
                <ul className="space-y-4">
                  {['Kanban board visualization', 'Task assignment & deadlines', 'Client-linked projects'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground/80">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn className="order-2">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border-gray/50">
                  <Image src={PLACEHOLDER_IMAGE} alt="Projects Interface" className="w-full h-full object-cover" width={800} />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="w-full bg-secondary/20 py-24 border-y border-border-gray/30">
        <div className="max-w-[100rem] mx-auto px-6">
          <FadeIn>
            <div className="bg-white rounded-3xl p-12 md:p-16 shadow-sm border border-border-gray/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
              
              <div className="flex flex-col md:flex-row gap-12 items-start relative z-10">
                <div className="md:w-1/3">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
                    <Gift className="w-5 h-5" />
                    <span className="font-bold text-sm uppercase tracking-wider">Bonus Content</span>
                  </div>
                  <h3 className="font-heading text-4xl text-foreground mb-4">Everything You Need to Succeed</h3>
                  <p className="text-foreground/60 text-lg">We've included essential resources to help you get set up in minutes, not days.</p>
                </div>
                
                <div className="md:w-2/3 grid sm:grid-cols-2 gap-6">
                  {[
                    { title: "Master Dashboard", desc: "See everything at a glance" },
                    { title: "Pre-built Templates", desc: "For notes, invoices, and more" },
                    { title: "Setup Guide", desc: "Step-by-step instructions" },
                    { title: "Video Walkthrough", desc: "Visual tour of all features" },
                    { title: "Email Support", desc: "Get help when you need it" }
                  ].map((bonus, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30">
                      <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-foreground">{bonus.title}</h4>
                        <p className="text-sm text-foreground/70">{bonus.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Who This Is For */}
      <section className="w-full bg-background py-32">
        <div className="max-w-[100rem] mx-auto px-6">
          <FadeIn className="text-center mb-20">
            <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-6">Who This Is For</h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <FadeIn delay={0.1}>
              <div className="h-full p-10 rounded-3xl bg-secondary/20 border border-border-gray/50">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-3xl text-foreground">This is for you if...</h3>
                </div>
                <ul className="space-y-6">
                  {[
                    "You're a coach, consultant, or therapist managing 5–50 private clients",
                    "You need a centralized system for client information and session notes",
                    "You want to track finances without complex accounting software",
                    "You prefer Notion's flexibility over rigid CRM platforms",
                    "You're looking for a professional solution that's ready to use immediately"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-lg text-foreground/80">
                      <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="h-full p-10 rounded-3xl bg-white border border-border-gray/50 shadow-sm">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
                    <Target className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="font-heading text-3xl text-foreground">This might not be for you if...</h3>
                </div>
                <ul className="space-y-6 mb-8">
                  {[
                    "You need HIPAA-compliant medical record storage (Notion is not HIPAA-compliant)",
                    "You manage more than 100 clients and need enterprise-level automation",
                    "You're looking for built-in invoicing or payment processing",
                    "You prefer not to use Notion or want a standalone app"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-lg text-foreground/80">
                      <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="p-6 bg-secondary/30 rounded-xl border border-border-gray/30">
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    <strong>Important:</strong> This template is designed for general business use. If you handle protected health information or require HIPAA compliance, please consult with a compliance specialist before use.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="w-full bg-foreground text-background py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.05),transparent_50%)] pointer-events-none" />
        
        <div className="max-w-[100rem] mx-auto px-6 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <FadeIn>
              <h2 className="font-heading text-5xl md:text-6xl text-background mb-6">Simple, Transparent Pricing</h2>
              <p className="text-xl text-background/70 mb-16">One payment. Lifetime access. No monthly fees.</p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-background text-foreground rounded-3xl p-12 shadow-2xl relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-6 py-2 rounded-full font-bold text-sm tracking-wider uppercase shadow-lg">
                  Most Popular
                </div>

                <h3 className="font-heading text-3xl mb-4">Private Professional Command Center</h3>
                <div className="flex items-baseline justify-center gap-2 mb-8">
                  <span className="text-6xl font-bold tracking-tight">$97</span>
                  <span className="text-foreground/60 text-xl">USD</span>
                </div>

                <div className="space-y-4 mb-10 text-left max-w-md mx-auto">
                  {[
                    "Complete Notion template with 4 databases",
                    "Client CRM, Notes, Finance, Projects",
                    "Master Dashboard & pre-built templates",
                    "Setup guide and video walkthrough",
                    "Email support for setup questions",
                    "Instant digital delivery",
                    "30-day money-back guarantee"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-foreground/80">{item}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-xl py-8 rounded-xl font-bold transition-all shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-1"
                  onClick={() => window.location.href = 'https://buy.stripe.com/test_placeholder'}
                >
                  Get Instant Access
                </Button>
                
                <p className="mt-6 text-sm text-foreground/50 flex items-center justify-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Secure payment via Stripe
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full bg-background py-32">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-6">Frequently Asked Questions</h2>
          </FadeIn>

          <div className="space-y-4">
            {[
              {
                q: "What exactly do I receive after purchase?",
                a: "You'll receive an email with a link to duplicate the Notion template into your own workspace. The template includes all 4 databases (Client CRM, Session Notes, Finance Tracker, Project Management), the master dashboard, pre-built templates, a setup guide, and a video walkthrough. Everything is ready to use immediately."
              },
              {
                q: "Do I need a paid Notion account?",
                a: "No. This template works perfectly with Notion's free plan. You can use it with any Notion account (free or paid). If you don't have a Notion account yet, you can create one for free at notion.so."
              },
              {
                q: "How is the template delivered?",
                a: "Immediately after your purchase is complete, you'll receive an email with a unique link to duplicate the template. Simply click the link, and the entire system will be copied into your Notion workspace. Delivery is instant—no waiting."
              },
              {
                q: "What is your refund policy?",
                a: "We offer a 30-day money-back guarantee. If you're not satisfied with the template for any reason, simply email us at support@luxlairs.com within 30 days of purchase for a full refund. No questions asked."
              },
              {
                q: "Can I customize the template?",
                a: "Absolutely. Once you duplicate the template into your Notion workspace, it's yours to customize however you like. Add fields, change layouts, modify templates—make it work perfectly for your specific workflow."
              },
              {
                q: "Do you offer support?",
                a: "Yes. We provide email support for setup questions and technical issues. If you need help getting started or have questions about using the template, reach out to support@luxlairs.com and we'll assist you."
              }
            ].map((faq, idx) => (
              <FadeIn key={idx} delay={idx * 0.05}>
                <div className="border border-border-gray/50 rounded-2xl overflow-hidden bg-secondary/10">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-secondary/20 transition-colors"
                  >
                    <span className="font-heading text-xl text-foreground pr-8">{faq.q}</span>
                    {openFaq === idx ? (
                      <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-foreground/50 flex-shrink-0" />
                    )}
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === idx ? "auto" : 0, opacity: openFaq === idx ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-foreground/70 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full bg-secondary/30 py-32 border-t border-border-gray/30">
        <div className="max-w-[100rem] mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="font-heading text-5xl md:text-6xl text-foreground mb-8">
              Ready to Transform Your <br /> Client Management?
            </h2>
            <p className="font-paragraph text-xl text-foreground/60 mb-12 max-w-2xl mx-auto">
              Join hundreds of professionals who have streamlined their practice with the Private Professional Command Center.
            </p>
            <Button
              onClick={() => scrollToSection('pricing')}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-12 py-8 rounded-full font-bold transition-all shadow-xl shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-1"
            >
              Get Started Today – $97
            </Button>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </div>
  );
}