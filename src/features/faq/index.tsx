import { Minus, Plus } from 'lucide-react'
import { PageTitle } from '@/components/common/PageTitle'
import { faqs } from '@/features/faq/data/faq'

export default function FaqPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Frequently Asked Questions"
        current="Faq"
        description="Answers about Sonoscan Hospital, its specialities, emergency services and appointments."
        backgroundImage="/assets/img/health/neurology-4.webp"
      />

      <section id="faq" className="faq section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3">
            <div className="px-3 w-full lg:w-3/4 mx-auto">
              <div className="faq-wrapper">
                {faqs.map((faq, index) => (
                  <div
                    className={`faq-item${index === 0 ? ' faq-active' : ''}`}
                    data-aos="fade-up"
                    data-aos-delay={String(150 + index * 50)}
                    key={faq.question}
                  >
                    <div className="faq-header">
                      <span className="faq-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h4>{faq.question}</h4>
                      <div className="faq-toggle">
                        <i className="faq-plus">
                          <Plus
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                        <i className="faq-minus">
                          <Minus
                            className="h-[1em] w-[1em]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </i>
                      </div>
                    </div>
                    <div className="faq-content">
                      <div className="content-inner">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
