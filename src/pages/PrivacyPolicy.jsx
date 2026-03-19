import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const lastUpdated = 'March 19, 2026'

export default function PrivacyPolicy() {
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
              Privacy Policy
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
                Oriental Wellness ("we", "our", or "us") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                information when you visit our website orientalwellness.com and use our services.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">1. Information We Collect</h2>
              
              <h3 className="text-ink-black font-medium mt-6 mb-3">Personal Information</h3>
              <p className="text-charcoal mb-4">
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>Register for an account (name, email address, password)</li>
                <li>Subscribe to our newsletter (email address)</li>
                <li>Purchase courses or products (payment information, billing address)</li>
                <li>Contact our support team (name, email, message content)</li>
                <li>Participate in community features (username, profile information, posts)</li>
              </ul>

              <h3 className="text-ink-black font-medium mt-6 mb-3">Automatically Collected Information</h3>
              <p className="text-charcoal mb-4">
                When you access our website, we may automatically collect certain information, including:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>Device information (browser type, operating system, device type)</li>
                <li>Log data (IP address, access times, pages viewed)</li>
                <li>Usage data (features used, videos watched, practice duration)</li>
                <li>Location data (country/region based on IP address)</li>
              </ul>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">2. How We Use Your Information</h2>
              <p className="text-charcoal mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>Provide, operate, and maintain our services</li>
                <li>Process transactions and deliver purchased content</li>
                <li>Send administrative information and updates</li>
                <li>Send marketing and promotional communications (with your consent)</li>
                <li>Improve our website, content, and user experience</li>
                <li>Analyze usage patterns and trends</li>
                <li>Protect against fraudulent or illegal activity</li>
              </ul>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">3. Cookies and Tracking Technologies</h2>
              <p className="text-charcoal mb-4">
                We use cookies and similar tracking technologies to collect and track information 
                and to improve our website. For more details, please see our{' '}
                <a href="/cookies" className="text-pine-green hover:underline">Cookie Policy</a>.
              </p>
              <p className="text-charcoal mb-4">
                You can instruct your browser to refuse all cookies or indicate when a cookie is 
                being sent. However, some parts of our website may not function properly without cookies.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">4. Third-Party Services</h2>
              <p className="text-charcoal mb-4">
                We may use third-party services for:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li><strong>Payment Processing:</strong> Stripe and PayPal process your payments. 
                    These services have their own privacy policies.</li>
                <li><strong>Analytics:</strong> Google Analytics helps us understand how visitors 
                    use our website. For more information, see Google's privacy policy.</li>
                <li><strong>Email Services:</strong> We use email service providers to send 
                    newsletters and transactional emails.</li>
              </ul>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">5. Data Sharing and Disclosure</h2>
              <p className="text-charcoal mb-4">
                We do not sell, trade, or rent your personal information. We may share your 
                information in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>With service providers who assist us in operating our website</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights, privacy, safety, or property</li>
                <li>In connection with a merger, acquisition, or sale of assets</li>
              </ul>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">6. Data Retention</h2>
              <p className="text-charcoal mb-4">
                We retain your personal information for as long as necessary to fulfill the purposes 
                outlined in this Privacy Policy, unless a longer retention period is required or 
                permitted by law. You may request deletion of your account and personal data at any time.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">7. Your Rights (GDPR)</h2>
              <p className="text-charcoal mb-4">
                If you are a resident of the European Economic Area (EEA), you have the following data protection rights:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li><strong>Access:</strong> Request a copy of your personal data</li>
                <li><strong>Rectification:</strong> Request correction of inaccurate data</li>
                <li><strong>Erasure:</strong> Request deletion of your personal data</li>
                <li><strong>Restriction:</strong> Request restriction of processing</li>
                <li><strong>Portability:</strong> Receive your data in a structured format</li>
                <li><strong>Objection:</strong> Object to processing of your personal data</li>
              </ul>
              <p className="text-charcoal mb-4">
                To exercise these rights, please contact us at privacy@orientalwellness.com.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">8. Data Security</h2>
              <p className="text-charcoal mb-4">
                We implement appropriate technical and organizational security measures to protect 
                your personal information. However, no method of transmission over the Internet or 
                electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">9. Children's Privacy</h2>
              <p className="text-charcoal mb-4">
                Our website is not intended for children under 16 years of age. We do not knowingly 
                collect personal information from children under 16. If you believe we have collected 
                information from a child under 16, please contact us immediately.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">10. International Transfers</h2>
              <p className="text-charcoal mb-4">
                Your information may be transferred to and processed in countries other than your 
                country of residence. We ensure appropriate safeguards are in place for such transfers, 
                including standard contractual clauses for transfers outside the EEA.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">11. Changes to This Policy</h2>
              <p className="text-charcoal mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new Privacy Policy on this page and updating the "Last updated" date. 
                We encourage you to review this Privacy Policy periodically.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">12. Contact Us</h2>
              <p className="text-charcoal mb-4">
                If you have questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-rice-cream p-4 rounded-lg">
                <p className="text-charcoal">
                  <strong>Oriental Wellness</strong><br />
                  Email: privacy@orientalwellness.com<br />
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
