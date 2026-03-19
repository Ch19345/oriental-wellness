import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const lastUpdated = 'March 19, 2026'

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-rice-cream">
      {/* Header */}
      <section className="pt-16 pb-8 bg-rice-white">
        <div className="container-narrow">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeInUp}
          >
            <span className="text-pine-green text-sm font-medium tracking-wider uppercase">
              Legal
            </span>
            <h1 className="text-ink-black mt-2 mb-4">
              Terms of Service
            </h1>
            <p className="text-stone text-sm">
              Last updated: {lastUpdated}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="card-elegant">
            <div className="prose prose-stone max-w-none">
              <p className="text-charcoal mb-6">
                Welcome to Oriental Wellness. These Terms of Service ("Terms") govern your access to 
                and use of our website orientalwellness.com and all related services, content, and 
                products offered by Oriental Wellness ("we", "us", or "our").
              </p>
              <p className="text-charcoal mb-6">
                By accessing or using our services, you agree to be bound by these Terms. If you do 
                not agree to these Terms, please do not use our services.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">1. Acceptance of Terms</h2>
              <p className="text-charcoal mb-4">
                By creating an account, accessing, or using our services, you confirm that you:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>Are at least 16 years of age</li>
                <li>Have the legal capacity to enter into a binding agreement</li>
                <li>Will comply with these Terms and all applicable laws</li>
                <li>Will provide accurate and complete registration information</li>
              </ul>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">2. Description of Services</h2>
              <p className="text-charcoal mb-4">
                Oriental Wellness provides:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>Online video tutorials for gentle movement and wellness practices</li>
                <li>Structured courses and learning programs</li>
                <li>Community forums and discussion platforms</li>
                <li>E-commerce for wellness products</li>
                <li>Practice tools and tracking features</li>
              </ul>
              <p className="text-charcoal mb-4">
                <strong>Important Disclaimer:</strong> Our content is for educational and wellness 
                purposes only. It is not intended to diagnose, treat, cure, or prevent any disease 
                or medical condition. Always consult with a qualified healthcare professional before 
                starting any new exercise or wellness program, especially if you have pre-existing 
                health conditions or injuries.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">3. Account Registration</h2>
              <p className="text-charcoal mb-4">
                To access certain features, you must create an account. You agree to:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>Provide accurate, current, and complete information during registration</li>
                <li>Maintain and update your information to keep it accurate</li>
                <li>Maintain the security of your password and accept all risks of unauthorized access</li>
                <li>Notify us immediately of any unauthorized use of your account</li>
                <li>Not create multiple accounts to circumvent restrictions</li>
              </ul>
              <p className="text-charcoal mb-4">
                You are responsible for all activities that occur under your account.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">4. Content and Intellectual Property</h2>
              <h3 className="text-ink-black font-medium mt-6 mb-3">Our Content</h3>
              <p className="text-charcoal mb-4">
                All content on our website, including videos, tutorials, courses, text, graphics, 
                logos, and software, is the property of Oriental Wellness or our content providers 
                and is protected by copyright, trademark, and other intellectual property laws.
              </p>
              <p className="text-charcoal mb-4">
                You may not:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>Copy, reproduce, distribute, or create derivative works without permission</li>
                <li>Use our content for commercial purposes</li>
                <li>Remove any proprietary notices from our content</li>
                <li>Share your account credentials or downloaded content with others</li>
                <li>Use automated systems to scrape or download content</li>
              </ul>

              <h3 className="text-ink-black font-medium mt-6 mb-3">Your Content</h3>
              <p className="text-charcoal mb-4">
                By posting content in our community areas, you grant us a non-exclusive, worldwide, 
                royalty-free license to use, display, and distribute your content in connection 
                with our services. You retain ownership of your content and are responsible for 
                ensuring it does not violate these Terms or any third party's rights.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">5. Purchases and Payments</h2>
              <h3 className="text-ink-black font-medium mt-6 mb-3">Pricing and Payment</h3>
              <p className="text-charcoal mb-4">
                All prices are displayed in USD unless otherwise noted. We reserve the right to 
                modify prices at any time, but price changes will not affect purchases already made.
              </p>
              <p className="text-charcoal mb-4">
                We accept payment via Stripe and PayPal. By making a purchase, you authorize us to 
                charge your selected payment method for the total amount shown.
              </p>

              <h3 className="text-ink-black font-medium mt-6 mb-3">Refund Policy</h3>
              <p className="text-charcoal mb-4">
                We offer a 30-day satisfaction guarantee on all courses and digital products. 
                To request a refund, contact our support team within 30 days of purchase. 
                Physical products may be returned within 30 days in original, unused condition.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">6. Community Guidelines</h2>
              <p className="text-charcoal mb-4">
                When using our community features, you agree to:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>Be respectful and supportive to all community members</li>
                <li>Not post content that is harmful, offensive, discriminatory, or harassing</li>
                <li>Not post medical advice or make health claims</li>
                <li>Not share personal information of others without consent</li>
                <li>Not spam, advertise, or promote products without permission</li>
                <li>Not impersonate others or misrepresent your affiliation</li>
              </ul>
              <p className="text-charcoal mb-4">
                We may remove content and suspend accounts that violate these guidelines at our discretion.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">7. Prohibited Uses</h2>
              <p className="text-charcoal mb-4">
                You may not use our services to:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on the rights of others</li>
                <li>Distribute malware or harmful code</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with the proper functioning of our services</li>
                <li>Collect personal information of other users</li>
              </ul>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">8. Disclaimer of Warranties</h2>
              <p className="text-charcoal mb-4">
                OUR SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, 
                EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF 
                MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
              </p>
              <p className="text-charcoal mb-4">
                We do not warrant that our services will be uninterrupted, error-free, or free of 
                viruses or other harmful components.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">9. Limitation of Liability</h2>
              <p className="text-charcoal mb-4">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, ORIENTAL WELLNESS SHALL NOT BE LIABLE FOR 
                ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS 
                OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, 
                USE, GOODWILL, OR OTHER INTANGIBLE LOSSES.
              </p>
              <p className="text-charcoal mb-4">
                Our total liability for any claim arising from your use of our services shall not 
                exceed the amount you paid us in the twelve (12) months preceding the claim.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">10. Indemnification</h2>
              <p className="text-charcoal mb-4">
                You agree to indemnify and hold harmless Oriental Wellness and our officers, directors, 
                employees, and agents from any claims, damages, liabilities, costs, and expenses 
                (including reasonable attorneys' fees) arising from your use of our services or 
                violation of these Terms.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">11. Changes to Terms</h2>
              <p className="text-charcoal mb-4">
                We may modify these Terms at any time. We will notify you of material changes by 
                posting the updated Terms on our website and updating the "Last updated" date. 
                Your continued use of our services after such changes constitutes acceptance of 
                the modified Terms.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">12. Termination</h2>
              <p className="text-charcoal mb-4">
                We may suspend or terminate your account at any time for any reason, including 
                violation of these Terms. Upon termination, your right to use our services will 
                immediately cease. Provisions that by their nature should survive termination 
                shall remain in effect.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">13. Governing Law</h2>
              <p className="text-charcoal mb-4">
                These Terms shall be governed by and construed in accordance with the laws of 
                [Your Jurisdiction], without regard to its conflict of law provisions. Any disputes 
                arising from these Terms shall be resolved in the courts of [Your Jurisdiction].
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">14. Contact Us</h2>
              <p className="text-charcoal mb-4">
                If you have questions about these Terms, please contact us:
              </p>
              <div className="bg-rice-cream p-4 rounded-lg">
                <p className="text-charcoal">
                  <strong>Oriental Wellness</strong><br />
                  Email: legal@orientalwellness.com<br />
                  Address: [Your Business Address]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
