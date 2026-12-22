import { Bell, Info, Mail } from 'lucide-react'
import { AppLink } from '@/components/common/AppLink'
import { PageTitle } from '@/components/common/PageTitle'

export default function TermsPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Terms"
        current="Terms"
        backgroundImage="/assets/img/health/facilities-9.webp"
      />

      <section id="terms-of-service" className="terms-of-service section">
        <div className="container" data-aos="fade-up">
          <div className="tos-header text-center" data-aos="fade-up">
            <span className="last-updated">Last Updated: 2026</span>
            <h2>Terms &amp; Conditions</h2>
            <p>Please read these terms carefully before using our services</p>
          </div>

          <div className="tos-content" data-aos="fade-up" data-aos-delay="200">
            <div id="agreement" className="content-section">
              <h3>1. Agreement to Terms</h3>
              <p>
                Welcome to SONOSCAN HEALTHCARE. These terms and conditions
                outline the rules and regulations for the use of SONOSCAN
                HEALTHCARE PVT LTD's website. By accessing this website we
                assume you accept these terms and conditions. Do not continue to
                use the website if you do not agree to all terms stated on this
                page.
              </p>
              <div className="info-box">
                <i>
                  <Info
                    className="h-[1em] w-[1em]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </i>
                <p>
                  These terms apply to all users, visitors and others who access
                  or use our services.
                </p>
              </div>
            </div>

            <div id="intellectual-property" className="content-section">
              <h3>2. Cookies</h3>
              <p>
                We employ the use of cookies. By accessing SONOSCAN HEALTHCARE,
                you agree to the use of cookies in agreement with our Privacy
                Policy.
              </p>
            </div>

            <div id="user-accounts" className="content-section">
              <h3>3. License</h3>
              <p>
                Unless otherwise stated, SONOSCAN HEALTHCARE PVT LTD owns the
                intellectual property rights for all material on this website.
                You may not:
              </p>
              <ul className="list-items">
                <li>Republish material from this website</li>
                <li>Sell or rent material from this website</li>
                <li>Duplicate content from this website</li>
                <li>Redistribute content from this website</li>
              </ul>
            </div>

            <div id="prohibited" className="content-section">
              <h3>4. User Comments</h3>
              <p>
                We do not filter or review comments before they appear. Comments
                reflect the views of the users who post them and not the views
                of the company.
              </p>
            </div>

            <div id="disclaimer" className="content-section">
              <h3>5. Hyperlinking to Our Content</h3>
              <p>
                Organizations such as government agencies, search engines and
                news organizations may link to our website without prior written
                approval.
              </p>
            </div>

            <div id="limitation" className="content-section">
              <h3>6. Refund &amp; Cancellation Policy</h3>
              <p>
                The E-Health Package is valid for the selected date and time or
                within 7 days. Cancellation is allowed within 72 hours, and
                refunds will be processed to the original payment method.
              </p>
            </div>

            <div id="indemnification" className="content-section">
              <h3>7. iFrames</h3>
              <p>
                You may not create frames around our webpages that alter in any
                way the visual presentation or appearance of our website without
                prior permission.
              </p>
            </div>

            <div id="termination" className="content-section">
              <h3>8. Content Liability</h3>
              <p>
                We are not responsible for content appearing on other websites
                that link to us.
              </p>
            </div>

            <div id="governing-law" className="content-section">
              <h3>9. Reservation of Rights</h3>
              <p>
                We reserve the right to request the removal of any links to our
                website and to amend these terms at any time.
              </p>
            </div>

            <div id="changes" className="content-section">
              <h3>10. Disclaimer</h3>
              <p>
                We do not guarantee the accuracy or continuous availability of
                this website at all times.
              </p>
              <div className="notice-box">
                <i>
                  <Bell
                    className="h-[1em] w-[1em]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </i>
                <p>
                  By continuing to access or use our service after revisions
                  become effective, you agree to be bound by the revised terms.
                </p>
              </div>
            </div>
          </div>

          <div className="tos-contact" data-aos="fade-up" data-aos-delay="300">
            <div className="contact-box">
              <div className="contact-icon">
                <i>
                  <Mail
                    className="h-[1em] w-[1em]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </i>
              </div>
              <div className="contact-content">
                <h4>Questions About Terms?</h4>
                <p>
                  If you have any questions about these Terms, please contact
                  us.
                </p>
                <AppLink to="/contact" className="contact-link">
                  Contact Support
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
