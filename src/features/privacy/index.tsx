import { PageTitle } from '@/components/common/PageTitle'
import { hospitalInfo } from '@/data/hospital'

export default function PrivacyPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Privacy"
        current="Privacy"
        backgroundImage="/assets/img/health/facilities-9.webp"
      />

      <section id="privacy" className="privacy section">
        <div className="container" data-aos="fade-up">
          <div className="privacy-header" data-aos="fade-up">
            <div className="header-content">
              <div className="last-updated">Effective Date: 2026</div>
              <h1>Privacy Policy</h1>
              <p className="intro-text">
                Your privacy is our priority. This policy explains how Sonoscan
                Healthcare Pvt Ltd collects, uses, shares and protects the
                personal data you provide when using this website and our
                services.
              </p>
            </div>
          </div>

          <div className="privacy-content" data-aos="fade-up">
            <div className="content-section">
              <h2>1. Interpretation and Definitions</h2>
              <p>
                The words with capitalized initials have meanings defined under
                the following conditions.
              </p>
              <ul>
                <li>
                  <strong>Account:</strong> A unique account to access our
                  services.
                </li>
                <li>
                  <strong>Company:</strong> SONOSCAN HEALTHCARE PVT LTD,
                  Kolkata.
                </li>
                <li>
                  <strong>Cookies:</strong> Small files stored on your device.
                </li>
                <li>
                  <strong>Device:</strong> A mobile, desktop or tablet device.
                </li>
                <li>
                  <strong>Personal Data:</strong> Information that can identify
                  a user.
                </li>
                <li>
                  <strong>Service:</strong> Our website.
                </li>
                <li>
                  <strong>You:</strong> The user of the service.
                </li>
              </ul>
            </div>

            <div className="content-section">
              <h2>2. Collecting and Using Your Personal Data</h2>
              <h3>2.1 Personal Data</h3>
              <p>
                We may ask you to provide certain personally identifiable
                information, including:
              </p>
              <ul>
                <li>Email address</li>
                <li>Name</li>
                <li>Phone number</li>
                <li>Address details</li>
              </ul>

              <h3>2.2 Usage Data</h3>
              <p>
                Usage data may include your IP address, browser type, the pages
                you visit and session duration.
              </p>

              <h3>2.3 Tracking Technologies and Cookies</h3>
              <p>
                We use cookies and similar tracking technologies to support the
                operation of our website and to understand how it is used.
              </p>
            </div>

            <div className="content-section">
              <h2>3. Use of Your Personal Data</h2>
              <p>We use personal data to:</p>
              <ul>
                <li>Provide and maintain our services</li>
                <li>Manage accounts</li>
                <li>Communicate with you</li>
                <li>Send marketing updates where permitted</li>
                <li>Improve our services</li>
              </ul>
            </div>

            <div className="content-section">
              <h2>4. Sharing of Data</h2>
              <p>
                We may share personal data with service providers and business
                partners, and during legal or business transfers. We do not sell
                your personal information.
              </p>
            </div>

            <div className="content-section">
              <h2>5. Retention of Data</h2>
              <p>
                Data is retained only as long as necessary for legal and
                operational purposes.
              </p>
            </div>

            <div className="content-section">
              <h2>6. Security</h2>
              <p>
                We apply industry-standard security practices. However, no
                system can be guaranteed to be 100% secure.
              </p>
            </div>

            <div className="content-section">
              <h2>7. Children's Privacy</h2>
              <p>We do not knowingly collect data from children under 13.</p>
            </div>

            <div className="content-section">
              <h2>8. Changes to This Policy</h2>
              <p>
                This policy may be updated periodically. The current version
                will always be published on this page.
              </p>
            </div>
          </div>

          <div className="privacy-contact" data-aos="fade-up">
            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please
              contact us:
            </p>
            <div className="contact-details">
              <p>
                <strong>Email:</strong>{' '}
                <a href={`mailto:${hospitalInfo.privacyEmail}`}>
                  {hospitalInfo.privacyEmail}
                </a>
              </p>
              <p>
                <strong>Address:</strong> SONOSCAN HEALTHCARE PVT LTD,{' '}
                {hospitalInfo.address}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
