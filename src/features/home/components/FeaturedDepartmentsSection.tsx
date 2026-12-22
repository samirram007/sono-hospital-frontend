import { Link } from '@tanstack/react-router'

import { departments } from '@/data/hospital'
import '@/styles/specialities.css'

export function FeaturedDepartmentsSection() {
  return (
    <section id="featured-departments" className="specialities section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Our Specialities</h2>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="specialities-grid">
          {departments.map((department, index) => (
            <Link
              key={department.id}
              to="/departments/$departmentId"
              params={{ departmentId: department.id }}
              className="speciality-card"
              data-aos="zoom-in"
              data-aos-delay={String(50 + (index % 3) * 75)}
            >
              <img
                src={department.specialityImage}
                alt={department.name}
                className="speciality-card-image"
              />
              <h3>{department.name}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
