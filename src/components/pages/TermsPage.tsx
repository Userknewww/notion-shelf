import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TermsPage() {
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

          <h1 className="font-heading text-5xl md:text-6xl text-foreground mb-6">
            Terms of Service
          </h1>
          
          <p className="font-paragraph text-base text-foreground/60 mb-12">
            Last Updated: January 20, 2026
          </p>

          <div className="space-y-8 font-paragraph text-base text-foreground/80 leading-relaxed">
            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">1. Agreement to Terms</h2>
              <p>
                By purchasing and using the Private Professional Command Center Notion template ("the Product"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not purchase or use the Product.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">2. Product Description</h2>
              <p className="mb-4">
                The Product is a digital Notion template designed for professional client management. It includes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Client CRM database</li>
                <li>Session notes system</li>
                <li>Finance tracker</li>
                <li>Project management system</li>
                <li>Master dashboard</li>
                <li>Pre-built templates</li>
                <li>Setup guide and video walkthrough</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">3. License Grant</h2>
              <p className="mb-4">
                Upon purchase, you are granted a non-exclusive, non-transferable license to use the Product for your personal or business use. This license includes the right to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Duplicate the template into your Notion workspace</li>
                <li>Customize and modify the template for your own use</li>
                <li>Use the template for managing your professional practice</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">4. Restrictions</h2>
              <p className="mb-4">
                You may NOT:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Resell, redistribute, or share the template with others</li>
                <li>Claim the template as your own creation</li>
                <li>Use the template to create competing products</li>
                <li>Share your access link with others</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">5. Payment and Pricing</h2>
              <p>
                The Product is sold as a one-time purchase for $97 USD. Payment is processed securely through Stripe. All sales are final, subject to our 30-day money-back guarantee as outlined in our Refund Policy.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">6. Delivery</h2>
              <p>
                The Product is delivered digitally via email immediately after purchase. You will receive a unique link to duplicate the template into your Notion workspace. It is your responsibility to ensure the email address provided at checkout is accurate.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">7. Notion Account Requirement</h2>
              <p>
                Use of the Product requires a Notion account (free or paid). LuxLairs LLC is not affiliated with Notion and is not responsible for Notion's service availability, terms, or policies.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">8. No Warranties</h2>
              <p>
                The Product is provided "as is" without warranties of any kind, either express or implied. We do not guarantee that the Product will meet your specific requirements or that it will be error-free.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">9. Limitation of Liability</h2>
              <p>
                LuxLairs LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use the Product.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">10. Compliance and Professional Use</h2>
              <p className="mb-4">
                The Product is designed for general business use. Important compliance notes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>This template is NOT HIPAA-compliant</li>
                <li>Do not store protected health information (PHI) in this template</li>
                <li>Users are responsible for ensuring compliance with applicable laws and regulations</li>
                <li>Consult with legal and compliance professionals for your specific requirements</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">11. Support</h2>
              <p>
                We provide email support for setup questions and technical issues. Support is provided on a best-effort basis and does not include customization services or Notion training.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">12. Updates and Modifications</h2>
              <p>
                We may update the Product from time to time. Updates are provided at our discretion and are not guaranteed. We reserve the right to modify these Terms of Service at any time.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">13. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">14. Contact Information</h2>
              <p>
                For questions about these Terms of Service, please contact us at:
                <br />
                <strong>Email:</strong> support@luxlairs.com
                <br />
                <strong>Business Name:</strong> LuxLairs LLC
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
