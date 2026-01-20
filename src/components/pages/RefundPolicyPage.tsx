import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RefundPolicyPage() {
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
            Refund Policy
          </h1>
          
          <p className="font-paragraph text-base text-foreground/60 mb-12">
            Last Updated: January 20, 2026
          </p>

          <div className="space-y-8 font-paragraph text-base text-foreground/80 leading-relaxed">
            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">30-Day Money-Back Guarantee</h2>
              <p>
                We stand behind the quality of the Private Professional Command Center Notion template. If you're not completely satisfied with your purchase, we offer a full refund within 30 days of your purchase date—no questions asked.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">How to Request a Refund</h2>
              <p className="mb-4">
                To request a refund, simply email us at <strong>support@luxlairs.com</strong> within 30 days of your purchase. Please include:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Your order number or purchase confirmation email</li>
                <li>The email address used for purchase</li>
                <li>A brief note that you'd like a refund (optional—we don't require a reason)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Refund Processing Time</h2>
              <p>
                Once we receive your refund request, we will process it within 2-3 business days. The refund will be issued to the original payment method used for the purchase. Depending on your bank or credit card company, it may take an additional 5-10 business days for the refund to appear in your account.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">What Happens After a Refund</h2>
              <p>
                After a refund is processed, your access to any future updates or support for the Product will be terminated. However, since this is a digital product that you've already duplicated into your Notion workspace, we cannot remove the template from your account. We trust that you will discontinue use of the Product after receiving a refund.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Refund Eligibility</h2>
              <p className="mb-4">
                Our 30-day money-back guarantee applies to all purchases. However, refunds may be denied in cases of:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Requests made more than 30 days after the purchase date</li>
                <li>Suspected fraud or abuse of the refund policy</li>
                <li>Chargebacks or payment disputes filed without first contacting us</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Chargebacks</h2>
              <p>
                If you file a chargeback or payment dispute with your bank or credit card company without first contacting us for a refund, we reserve the right to dispute the chargeback and provide evidence of product delivery. Please contact us directly at support@luxlairs.com before initiating any payment disputes.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">No Partial Refunds</h2>
              <p>
                Because the Product is sold as a complete package, we do not offer partial refunds for individual components or features. All refunds are for the full purchase price.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Technical Issues</h2>
              <p>
                If you experience technical difficulties accessing or using the Product, please contact our support team at support@luxlairs.com before requesting a refund. We're committed to helping you resolve any issues and will work with you to ensure you can use the Product successfully.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-3xl text-foreground mb-4">Questions About This Policy</h2>
              <p>
                If you have any questions about our refund policy, please don't hesitate to reach out to us at support@luxlairs.com. We're here to help and want to ensure you have a positive experience with LuxLairs.
              </p>
            </section>

            <section className="bg-secondary p-8 rounded-lg mt-12">
              <h3 className="font-heading text-2xl text-foreground mb-4">Our Commitment to You</h3>
              <p>
                We believe in the value of the Private Professional Command Center and are confident it will help you manage your professional practice more effectively. Our 30-day money-back guarantee ensures you can try the Product risk-free. Your satisfaction is our priority.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
