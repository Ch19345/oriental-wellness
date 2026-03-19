import { motion } from 'framer-motion'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
}

const lastUpdated = 'March 19, 2026'

export default function CookiePolicy() {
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
              Cookie Policy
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
                This Cookie Policy explains how Oriental Wellness ("we", "us", or "our") uses 
                cookies and similar technologies on our website orientalwellness.com. It explains 
                what these technologies are and why we use them, as well as your rights to control 
                our use of them.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">What Are Cookies?</h2>
              <p className="text-charcoal mb-4">
                Cookies are small text files that are stored on your computer or mobile device when 
                you visit a website. They are widely used to make websites work more efficiently, 
                as well as to provide information to the website owners.
              </p>
              <p className="text-charcoal mb-4">
                Cookies can be "persistent" or "session" cookies. Persistent cookies remain on your 
                device for a set period or until you delete them. Session cookies are deleted when 
                you close your web browser.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">Types of Cookies We Use</h2>

              <h3 className="text-ink-black font-medium mt-6 mb-3">Essential Cookies</h3>
              <p className="text-charcoal mb-4">
                These cookies are necessary for the website to function and cannot be switched off 
                in our systems. They are usually set in response to actions you take, such as setting 
                your privacy preferences, logging in, or filling in forms.
              </p>
              <div className="bg-rice-cream p-4 rounded-lg mb-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-sand/30">
                      <th className="text-left py-2 text-ink-black">Cookie Name</th>
                      <th className="text-left py-2 text-ink-black">Purpose</th>
                      <th className="text-left py-2 text-ink-black">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="text-charcoal">
                    <tr className="border-b border-sand/20">
                      <td className="py-2">session_id</td>
                      <td className="py-2">Maintains your logged-in session</td>
                      <td className="py-2">Session</td>
                    </tr>
                    <tr className="border-b border-sand/20">
                      <td className="py-2">csrf_token</td>
                      <td className="py-2">Security - prevents cross-site request forgery</td>
                      <td className="py-2">Session</td>
                    </tr>
                    <tr>
                      <td className="py-2">cookie_consent</td>
                      <td className="py-2">Stores your cookie preferences</td>
                      <td className="py-2">1 year</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-ink-black font-medium mt-6 mb-3">Analytics Cookies</h3>
              <p className="text-charcoal mb-4">
                These cookies help us understand how visitors interact with our website by collecting 
                and reporting information anonymously. This helps us improve our website and services.
              </p>
              <div className="bg-rice-cream p-4 rounded-lg mb-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-sand/30">
                      <th className="text-left py-2 text-ink-black">Cookie Name</th>
                      <th className="text-left py-2 text-ink-black">Purpose</th>
                      <th className="text-left py-2 text-ink-black">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="text-charcoal">
                    <tr className="border-b border-sand/20">
                      <td className="py-2">_ga</td>
                      <td className="py-2">Google Analytics - distinguishes users</td>
                      <td className="py-2">2 years</td>
                    </tr>
                    <tr className="border-b border-sand/20">
                      <td className="py-2">_gid</td>
                      <td className="py-2">Google Analytics - distinguishes users</td>
                      <td className="py-2">24 hours</td>
                    </tr>
                    <tr>
                      <td className="py-2">_gat</td>
                      <td className="py-2">Google Analytics - throttles request rate</td>
                      <td className="py-2">1 minute</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-ink-black font-medium mt-6 mb-3">Functional Cookies</h3>
              <p className="text-charcoal mb-4">
                These cookies enable enhanced functionality and personalization, such as remembering 
                your preferences and settings. If you do not allow these cookies, some or all of 
                these services may not function properly.
              </p>
              <div className="bg-rice-cream p-4 rounded-lg mb-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-sand/30">
                      <th className="text-left py-2 text-ink-black">Cookie Name</th>
                      <th className="text-left py-2 text-ink-black">Purpose</th>
                      <th className="text-left py-2 text-ink-black">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="text-charcoal">
                    <tr className="border-b border-sand/20">
                      <td className="py-2">preferred_language</td>
                      <td className="py-2">Remembers your language preference</td>
                      <td className="py-2">1 year</td>
                    </tr>
                    <tr className="border-b border-sand/20">
                      <td className="py-2">video_quality</td>
                      <td className="py-2">Remembers your video quality preference</td>
                      <td className="py-2">30 days</td>
                    </tr>
                    <tr>
                      <td className="py-2">last_visited</td>
                      <td className="py-2">Remembers your last visited page</td>
                      <td className="py-2">30 days</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-ink-black font-medium mt-6 mb-3">Marketing Cookies</h3>
              <p className="text-charcoal mb-4">
                These cookies are used to track visitors across websites. The intention is to display 
                ads that are relevant and engaging for the individual user. We use these cookies 
                sparingly and only with your consent.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">Third-Party Cookies</h2>
              <p className="text-charcoal mb-4">
                Some cookies are placed by third-party services that appear on our pages. We do not 
                control these cookies. The third-party services we use include:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li><strong>Google Analytics:</strong> For website analytics. See Google's 
                    <a href="https://policies.google.com/privacy" className="text-pine-green hover:underline ml-1">Privacy Policy</a></li>
                <li><strong>Stripe:</strong> For payment processing. See Stripe's 
                    <a href="https://stripe.com/privacy" className="text-pine-green hover:underline ml-1">Privacy Policy</a></li>
                <li><strong>PayPal:</strong> For payment processing. See PayPal's 
                    <a href="https://www.paypal.com/privacy" className="text-pine-green hover:underline ml-1">Privacy Policy</a></li>
              </ul>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">How to Control Cookies</h2>

              <h3 className="text-ink-black font-medium mt-6 mb-3">Browser Settings</h3>
              <p className="text-charcoal mb-4">
                Most browsers allow you to control cookies through their settings. You can:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li>View what cookies are stored on your device and delete them individually</li>
                <li>Block third-party cookies</li>
                <li>Block cookies from specific sites</li>
                <li>Block all cookies from being set</li>
                <li>Delete all cookies when you close your browser</li>
              </ul>
              <p className="text-charcoal mb-4">
                Please note that blocking all cookies may impact your experience on our website, 
                and some features may not function properly.
              </p>
              <p className="text-charcoal mb-4">
                Instructions for managing cookies in popular browsers:
              </p>
              <ul className="list-disc pl-6 text-charcoal space-y-2 mb-4">
                <li><a href="https://support.google.com/chrome/answer/95647" className="text-pine-green hover:underline">Google Chrome</a></li>
                <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" className="text-pine-green hover:underline">Mozilla Firefox</a></li>
                <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" className="text-pine-green hover:underline">Safari</a></li>
                <li><a href="https://support.microsoft.com/en-us/windows/delete-and-manage-cookies-168dab11-0753-043d-7c16-ede5947fc64d" className="text-pine-green hover:underline">Microsoft Edge</a></li>
              </ul>

              <h3 className="text-ink-black font-medium mt-6 mb-3">Google Analytics Opt-Out</h3>
              <p className="text-charcoal mb-4">
                You can opt out of Google Analytics by installing the 
                <a href="https://tools.google.com/dlpage/gaoptout" className="text-pine-green hover:underline ml-1">
                  Google Analytics Opt-out Browser Add-on
                </a>.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">Do Not Track</h2>
              <p className="text-charcoal mb-4">
                Some browsers have a "Do Not Track" feature that signals to websites that you do not 
                want to have your online activity tracked. At this time, we do not respond to 
                "Do Not Track" signals, but we do offer cookie controls through this policy.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">Updates to This Policy</h2>
              <p className="text-charcoal mb-4">
                We may update this Cookie Policy from time to time. Any changes will be posted on 
                this page with an updated revision date. We encourage you to review this policy 
                periodically.
              </p>

              <h2 className="text-ink-black text-xl font-medium mt-8 mb-4">Contact Us</h2>
              <p className="text-charcoal mb-4">
                If you have questions about our use of cookies, please contact us:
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
