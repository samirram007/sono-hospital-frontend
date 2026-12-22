import DataIcon from '@/components/common/DataIcon'
import { PageTitle } from '@/components/common/PageTitle'
import { AnimatedNumber } from '@/components/common/AnimatedNumber'
import { aboutStats, aboutValues } from '@/features/about/data/about'
import { branches, technologyInfrastructure } from '@/data/hospital'
import { ReadMore } from '@/features/about/components/ReadMore'
import '@/styles/about.css'

export default function AboutPage() {
  return (
    <main className="main">
      <PageTitle
        heading="About Sonoscan"
        current="About"
        backgroundImage="/assets/img/health/facilities-9.webp"
      />

      <section id="about" className="about section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-3 items-center">
            <div
              className="px-3 w-full lg:w-1/2"
              data-aos="fade-right"
              data-aos-delay="100"
            >
              <div className="about-content">
                <h2>Your Health, Our Mission</h2>
                <p className="lead">
                  Expert Care — Advanced Technology — Trusted Doctors
                </p>
                <p>
                  Delivering quality healthcare with compassion, advanced
                  technology, and expert professionals.
                </p>

                <div className="stats-grid">
                  {aboutStats.map((stat) => (
                    <div className="stat-item" key={stat.label}>
                      <AnimatedNumber
                        value={stat.value}
                        className="stat-number"
                      />
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="px-3 w-full lg:w-1/2"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <div className="image-wrapper">
                <img
                  src="/assets/img/health/facilities-6.webp"
                  className="max-w-full h-auto main-image"
                  alt="Sonoscan Hospital"
                />
                <div
                  className="floating-image"
                  data-aos="zoom-in"
                  data-aos-delay="400"
                >
                  <img
                    src="/assets/img/health/staff-8.webp"
                    className="max-w-full h-auto"
                    alt="Sonoscan care team"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="values-section" data-aos="fade-up" data-aos-delay="300">
            <div className="flex flex-wrap -mx-3">
              <div className="px-3 w-full text-center">
                <h3>Who We Are</h3>
                <p className="section-description">
                  Our journey from 1990 in Malda to serving Kolkata and beyond
                  with advanced diagnostics and multispecialty care.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap -mx-3 mt-8">
              <div className="px-3 w-full lg:w-1/2">
                <ReadMore>
                  <p>
                    SONOSCAN, one of the best diagnostic chains in West Bengal,
                    started its journey with a mission to provide quality healthcare
                    at an affordable cost for society. With this mission &amp;
                    vision, it initiated the state-of-the-art diagnostic &amp;
                    multispecialty services in the year 1990 at Malda by deploying a
                    full-time, dedicated, highly qualified panel of reputed
                    radiologists &amp; pathologists, as well as highly skilled and
                    well-experienced paramedics from reputed institutions across the
                    country to fulfill the commitment SONOSCAN wants to deliver.
                  </p>
                  <p>
                    We sincerely believed that an Endeavour like this would be
                    successful only when we consistently focus on delivering our
                    objective, &quot;Quality healthcare at an affordable cost&quot;.
                    Today, Sonoscan treats more than one lakh patients per month. It
                    is the Single Largest Stand-alone Diagnostic Service Provider in
                    the Eastern zone, which has the highest number of patients per
                    month, because of our motto, which we follow and believe in.
                  </p>
                  <p>
                    With the continuous growth of medical demand, our thirst to
                    provide affordable and excellent medical support helped us start
                    inpatient admissions for Neurosurgery, Critical care and Dialysis
                    in 2007 and later for General Medicine, General Surgery, ENT &amp;
                    Orthopaedic Surgery in 2018.
                  </p>
                  <p>
                    To serve our patients better, we started the concept of doorstep
                    service by extending our branch in the neighboring area of
                    Balurghat in 2008, which provides diagnostic services similar to
                    our Kolkata centre. To enhance our dedicated service, we brought
                    in more employment for the people of this region by collaborating
                    with professional expert teams and started our paramedical
                    technician courses at Malda under the banner of SONOSCAN
                    Educational Institute, affiliated with the State Medical Faculty,
                    Govt of West Bengal.
                  </p>
                  <p>
                    In addition, in 2008, to provide our services to needy patients,
                    Sonoscan started the CT Scan unit at Malda Medical College under
                    the PPP Model with the Govt of West Bengal. Today, this tie-up is
                    catering to innumerable patients coming for treatments from
                    neighboring states and countries.
                  </p>
                </ReadMore>
              </div>

              <div className="px-3 w-full lg:w-1/2">
                <ReadMore>
                  <p>
                    With a legacy to look up to and always pioneering in upgrading
                    our expertise in medical services, SONOSCAN embarked on its new
                    journey in Kolkata in 2016, establishing state-of-the-art
                    integrated hi-tech infrastructure with the region&rsquo;s renowned
                    dedicated team of experienced and highly qualified pathologists,
                    radiologists, paramedics and various other specialists. Along
                    with multispecialty outdoor services, we are continuing to work
                    towards the same mission — delivering value-added healthcare
                    services at an affordable cost for all patients without
                    compromising quality.
                  </p>
                  <p>
                    Patient satisfaction is a reflection of our excellence in
                    practices and services rendered to patients. Consequently, with
                    our commitment and dedication towards our valuable patients, we
                    strive to be one of the best diagnostic centres in Kolkata. Over
                    the years, SONOSCAN has evolved towards providing better patient
                    care. Regardless of whether it is comfortable or convenient,
                    Sonoscan provides a multiplicity of services and focuses on
                    improving healthcare standards through preventive care.
                    Furthermore, in light of the emergency preparedness, we have
                    extended our services to provide the best healthcare services
                    24X7 in Kolkata, Malda, Balurghat, and, very recently, in
                    Gangarampur and Park Clinic, Kolkata.
                  </p>
                  <p>
                    SONOSCAN offers the latest in diagnostic imaging: 3 Tesla silent
                    MRI, 128 slice CT scans, DR system X-rays &amp; pathology
                    laboratories applying advanced methods like PCR, GEN-EXPRT,
                    histopathology, liquid-based cytology, etc., in addition to a
                    dedicated, qualified panel of reputed clinicians, as well as
                    highly skilled and well-experienced nurses and paramedics from
                    reputed institutions across the country.
                  </p>
                  <p>
                    Our efforts are always devoted to providing the best of our
                    services to meet our patients &amp; patients relatives&rsquo;
                    expectations. Therefore, we bring world-class healthcare services
                    to your doorsteps with the commitment of making healthcare
                    services more accessible and affordable. As a result of our
                    dedicated services for 365 days, we prove to be the best
                    diagnostic centre in all the geographic boundaries we serve.
                  </p>
                  <p>
                    We continue to move ahead in our journey with dedicated
                    commitment &amp; assurance to provide the best affordable
                    services with accuracy, sincerity and integrity. In taking our
                    journey forward, we tied up for providing cashless insurance
                    facilities, and in doing so we hoped we will be able to serve our
                    patients in a much better way, keeping in mind their convenience
                    and above all, &quot;Quality healthcare at an affordable cost&quot;.
                    In view of the above, we have tied up for cashless treatment for
                    patients under PPN with all leading government Insurance companies
                    viz., National Insurance, Oriental Insurance, New India Insurance
                    and United Insurance.
                  </p>
                </ReadMore>
              </div>
            </div>
          </div>

          <div
            className="values-section"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div className="flex flex-wrap -mx-3">
              <div className="px-3 w-full text-center">
                <h3>Our Mission &amp; Values</h3>
                <p className="section-description">
                  These principles guide everything we do in our commitment to
                  accessible, affordable healthcare
                </p>
              </div>
            </div>

            <div className="flex flex-wrap -mx-3">
              {aboutValues.map((value, index) => (
                <div
                  className="px-3 w-full lg:w-1/4 md:w-1/2"
                  data-aos="fade-up"
                  data-aos-delay={String(100 + index * 100)}
                  key={value.title}
                >
                  <div className="value-item">
                    <div className="value-icon">
                      <DataIcon name={value.icon} />
                    </div>
                    <h4>{value.title}</h4>
                    <p>{value.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="certifications-section"
            data-aos="fade-up"
            data-aos-delay="500"
          >
            <div className="flex flex-wrap -mx-3">
              <div className="px-3 w-full text-center">
                <h3>Our Healthcare Network</h3>
                <p className="section-description">
                  Hospital, multispecialty outdoor and diagnostic services
                  across the Sonoscan network
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center">
              {branches.map((branch, index) => (
                <div
                  className="w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/6 px-3"
                  data-aos="zoom-in"
                  data-aos-delay={String(100 + index * 100)}
                  key={branch.name}
                >
                  <div className="certification-item">
                    <span>{branch.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="values-section"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            <div className="flex flex-wrap -mx-3">
              <div className="px-3 w-full text-center">
                <h3>Technological Infrastructure</h3>
                <p className="section-description">
                  Our operating theatres and wards are equipped with
                  industry-leading machinery
                </p>
              </div>
            </div>

            <div className="flex flex-wrap -mx-3">
              {technologyInfrastructure.slice(0, 4).map((item, index) => (
                <div
                  className="px-3 w-full lg:w-1/4 md:w-1/2"
                  data-aos="fade-up"
                  data-aos-delay={String(100 + index * 100)}
                  key={item.label}
                >
                  <div className="value-item">
                    <div className="value-icon">
                      <DataIcon name={item.icon} />
                    </div>
                    <h4>{item.label}</h4>
                    <p>{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
