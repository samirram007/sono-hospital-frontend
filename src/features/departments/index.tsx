import { ArrowRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'

import DataIcon from '@/components/common/DataIcon'
import { PageTitle } from '@/components/common/PageTitle'
import { departments } from '@/data/hospital'
import '@/styles/departments.css'

export default function DepartmentsPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Departments"
        current="Departments"
        description="General Medicine, Critical Care, Orthopaedics, ENT, Neurosurgery and Dialysis under one roof"
        backgroundImage="/assets/img/departments/hero-general-medicine.jpg"
      />

      <section id="departments-tabs" className="departments-tabs section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="medical-specialties">
            <div className="flex flex-wrap -mx-3">
              <div className="px-3 w-full">
                <div className="specialty-navigation">
                  <div
                    className="nav nav-pills flex"
                    id="specialty-tabs"
                    role="tablist"
                    data-aos="fade-up"
                    data-aos-delay="400"
                  >
                    {departments.map((department, index) => (
                      <a
                        key={department.id}
                        className={`nav-link department-tab${index === 0 ? ' active' : ''}`}
                        id={`${department.id}-tab`}
                        data-bs-toggle="pill"
                        href={`#departments-tabs-${department.id}`}
                        role="tab"
                        aria-controls={`departments-tabs-${department.id}`}
                        aria-selected={index === 0 ? 'true' : 'false'}
                        data-aos="fade-up"
                        data-aos-delay={String(100 + index * 50)}
                      >
                        {department.shortName}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-3 w-full">
                <div
                  className="tab-content department-content"
                  id="specialty-content"
                  data-aos="fade-up"
                  data-aos-delay="500"
                >
                  {departments.map((department, index) => (
                    <div
                      key={department.id}
                      className={`tab-pane fade${index === 0 ? ' show active' : ''}`}
                      id={`departments-tabs-${department.id}`}
                      role="tabpanel"
                      aria-labelledby={`${department.id}-tab`}
                    >
                      <div className="flex flex-wrap -mx-3 department-layout">
                        <div className="px-3 w-full lg:w-1/3 lg:order-2">
                          <div className="department-image">
                            <img
                              src={department.image}
                              alt={`${department.name} Department`}
                              className="max-w-full h-auto"
                            />
                          </div>
                        </div>
                        <div className="px-3 w-full lg:w-2/3 lg:order-1">
                          <div className="department-info">
                            <h2 className="department-title">
                              {department.title}
                            </h2>
                            <p className="department-description">
                              {department.summary}
                            </p>

                            <div className="flex flex-wrap -mx-3 mt-6">
                              {department.services.map((service) => (
                                <div
                                  className="px-3 w-full md:w-1/2"
                                  key={service.title}
                                >
                                  <div className="service-item">
                                    <div className="service-icon">
                                      <DataIcon name={service.icon} size={26} />
                                    </div>
                                    <div className="service-content">
                                      <h4>{service.title}</h4>
                                      <p>{service.description}</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <Link
                              to="/departments/$departmentId"
                              params={{ departmentId: department.id }}
                              className="learn-more inline-flex mt-4"
                            >
                              <span>View Department Details</span>
                              <i>
                                <ArrowRight
                                  className="h-[1em] w-[1em]"
                                  strokeWidth={1.8}
                                  aria-hidden="true"
                                />
                              </i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="departments" className="departments section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap -mx-6">
            {departments.map((department, index) => (
              <div
                className="px-6 w-full lg:w-1/3 md:w-1/2"
                data-aos="fade-up"
                data-aos-delay={String(100 + (index % 3) * 100)}
                key={department.id}
              >
                <div className="department-card">
                  <div className="department-icon">
                    <DataIcon name={department.icon} size={30} />
                  </div>
                  <div className="department-image">
                    <img
                      src={department.image}
                      alt={`${department.name} Department`}
                      className="max-w-full h-auto"
                    />
                  </div>
                  <div className="department-content">
                    <h3>{department.name}</h3>
                    <p>{department.intro}</p>
                    <Link
                      to="/departments/$departmentId"
                      params={{ departmentId: department.id }}
                      className="learn-more"
                    >
                      <span>Learn More</span>
                      <i>
                        <ArrowRight
                          className="h-[1em] w-[1em]"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </i>
                    </Link>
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
