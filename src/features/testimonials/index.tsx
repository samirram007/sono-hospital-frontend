import { BadgeCheck, Quote } from 'lucide-react'
import { PageTitle } from '@/components/common/PageTitle'
import { commitments } from '@/features/testimonials/data/testimonials'

export default function TestimonialsPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Patient Stories"
        current="Patient Stories"
        description="Verified patient testimonials are not published on this site. Here are the commitments that guide care at Sonoscan Hospital."
        backgroundImage="/assets/img/health/pediatrics-3.webp"
      />

      <section
        id="featured-testimonials"
        className="featured-testimonials section"
      >
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="testimonials-14 swiper init-swiper">
            <div className="swiper-wrapper">
              {commitments.slice(0, 3).map((commitment) => (
                <div className="swiper-slide" key={commitment.title}>
                  <div className="testimonial-item">
                    <div className="stars">
                      <i>
                        <BadgeCheck
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </div>
                    <p>{commitment.text}</p>
                    <div className="profile">
                      <img
                        src="/assets/img/logo.webp"
                        className="testimonial-img"
                        alt="Sonoscan Hospital"
                        loading="lazy"
                      />
                      <div className="info">
                        <h4>
                          {commitment.title}{' '}
                          <i>
                            <BadgeCheck
                              className="h-[1em] w-[1em]"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </i>
                        </h4>
                        <span>Sonoscan Hospital</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="swiper-pagination"></div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="testimonials section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3">
            {commitments.map((commitment, index) => (
              <div
                className="px-3 w-full lg:w-1/2"
                data-aos="fade-up"
                data-aos-delay={String(100 + index * 100)}
                key={commitment.title}
              >
                <div className="testimonial-item">
                  <div className="stars">
                    <i>
                      <BadgeCheck
                        className="h-[1em] w-[1em]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </i>
                  </div>
                  <h5>{commitment.title}</h5>
                  <p>{commitment.text}</p>
                  <div className="testimonial-footer">
                    <div className="testimonial-author">
                      <img
                        src="/assets/img/logo.webp"
                        alt="Sonoscan Hospital"
                        className="max-w-full h-auto rounded-full"
                        loading="lazy"
                      />
                      <div>
                        <h5>Sonoscan Hospital</h5>
                        <span>Your Health, Our Mission</span>
                      </div>
                    </div>
                    <div className="quote-icon">
                      <i>
                        <Quote
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
