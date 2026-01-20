import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          
          <p className="font-paragraph text-base text-foreground/60 mb-12">
            Last Updated: January 20, 2026
          </p>

          <div className="space-y-8 font-paragraph text-base text-foreground/80 leading-relaxed">
            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Introduction</h2>
              <p>
                LuxLairs LLC ("we," "us," or "our") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you purchase and use the Private Professional Command Center Notion template.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Information We Collect</h2>
              <p className="mb-4">
                We collect information that you provide directly to us when you:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Make a Purchase:</strong> Name, email address, billing information (processed securely through Stripe)</li>
                <li><strong>Contact Us:</strong> Name, email address, and any information you choose to include in your message</li>
                <li><strong>Use Our Website:</strong> IP address, browser type, device information, and usage data (collected via standard web analytics)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">How We Use Your Information</h2>
              <p className="mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Process and fulfill your purchase</li>
                <li>Deliver the Product to you via email</li>
                <li>Provide customer support and respond to your inquiries</li>
                <li>Send you important updates about your purchase or our services</li>
                <li>Prevent fraud and ensure the security of our services</li>
                <li>Improve our website and Product offerings</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Payment Processing</h2>
              <p>
                All payment transactions are processed securely through Stripe, a third-party payment processor. We do not store your credit card information on our servers. Stripe's use of your personal information is governed by their privacy policy, which can be found at stripe.com/privacy.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Information Sharing and Disclosure</h2>
              <p className="mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Service Providers:</strong> With trusted third-party service providers (such as Stripe for payment processing and email delivery services) who assist us in operating our business</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights, property, or safety</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Data Retention</h2>
              <p>
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. Purchase records are typically retained for tax and accounting purposes.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Your Data Rights</h2>
              <p className="mb-4">
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The right to access the personal information we hold about you</li>
                <li>The right to request correction of inaccurate information</li>
                <li>The right to request deletion of your information (subject to legal obligations)</li>
                <li>The right to object to or restrict certain processing of your information</li>
                <li>The right to data portability</li>
              </ul>
              <p className="mt-4">
                To exercise any of these rights, please contact us at support@luxlairs.com.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Cookies and Tracking Technologies</h2>
              <p>
                Our website may use cookies and similar tracking technologies to enhance your browsing experience and analyze website traffic. You can control cookies through your browser settings, though disabling cookies may affect your ability to use certain features of our website.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites (such as Notion). We are not responsible for the privacy practices of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Data Security</h2>
              <p>
                We implement reasonable security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Children's Privacy</h2>
              <p>
                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">International Data Transfers</h2>
              <p>
                Your information may be transferred to and processed in countries other than your country of residence. These countries may have data protection laws that differ from those in your country. By using our services, you consent to the transfer of your information to the United States and other countries.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Marketing Communications</h2>
              <p>
                We may send you promotional emails about new products, special offers, or other information we think you may find interesting. You can opt out of these communications at any time by clicking the unsubscribe link in any email or by contacting us at support@luxlairs.com.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. Your continued use of our services after any changes constitutes your acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Contact Us</h2>
              <p>
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at:
                <br /><br />
                <strong>Email:</strong> support@luxlairs.com
                <br />
                <strong>Business Name:</strong> LuxLairs LLC
              </p>
            </section>

            <section className="bg-secondary p-8 rounded-lg mt-12">
              <h3 className="font-heading text-2xl text-foreground mb-4">Your Privacy Matters</h3>
              <p>
                We are committed to protecting your privacy and handling your personal information with care and respect. If you have any concerns about how we handle your data, please don't hesitate to reach out to us.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
