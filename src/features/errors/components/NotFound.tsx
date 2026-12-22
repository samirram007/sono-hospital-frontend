import {
  CircleHelp,
  Grid3x3,
  House,
  Info,
  NotebookText,
  Phone,
  Search,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { AppLink } from '@/components/common/AppLink'
import { PageTitle } from '@/components/common/PageTitle'

export default function NotFoundPage() {
  return (
    <main className="main">
      <PageTitle
        heading="404"
        current="404"
        backgroundImage="/assets/img/health/facilities-9.webp"
      />

      <section id="error-404" className="error-404 section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3">
            <div className="px-3 w-full lg:w-2/3 mx-auto text-center">
              <div
                className="error-number"
                data-aos="zoom-in"
                data-aos-delay="200"
              >
                404
              </div>

              <h1
                className="error-title"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                Page Not Found
              </h1>

              <p
                className="error-description"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                The page you are looking for might have been removed, had its
                name changed, or is temporarily unavailable. Please use the
                links below to find your way around the Sonoscan Hospital
                website.
              </p>

              <div
                className="error-actions"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <a href="/" className="btn-primary">
                  <i>
                    <House
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                  Back to Home
                </a>
                <AppLink to="/doctors" className="btn-secondary">
                  <i>
                    <Search
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </i>
                  Search Site
                </AppLink>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap -mx-3 mt-12">
            <div className="px-3 w-full lg:w-5/6 mx-auto">
              <div
                className="helpful-links"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                <h3>You might be looking for:</h3>
                <div className="links-grid">
                  <AppLink to="/about" className="link-item">
                    <i>
                      <Info
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>About Us</span>
                  </AppLink>
                  <AppLink to="/contact" className="link-item">
                    <i>
                      <Phone
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>Contact</span>
                  </AppLink>
                  <AppLink to="/services" className="link-item">
                    <i>
                      <Grid3x3
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>Services</span>
                  </AppLink>
                  <AppLink to="/gallery" className="link-item">
                    <i>
                      <NotebookText
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>Gallery</span>
                  </AppLink>
                  <AppLink to="/doctors" className="link-item">
                    <i>
                      <UserRound
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>Doctors</span>
                  </AppLink>
                  <AppLink to="/faq" className="link-item">
                    <i>
                      <CircleHelp
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>FAQs</span>
                  </AppLink>
                  <AppLink to="/privacy" className="link-item">
                    <i>
                      <ShieldCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                    <span>Privacy Policy</span>
                  </AppLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
