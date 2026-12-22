import {
  Award,
  Building2,
  CalendarDays,
  Filter,
  Search,
} from 'lucide-react'
import { useNavigate, useSearch } from '@tanstack/react-router'

import type { Doctor, DoctorSlot } from '@/data/hospital'
import { AppLink } from '@/components/common/AppLink'
import { PageTitle } from '@/components/common/PageTitle'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { doctors, groupDoctorsByDepartment } from '@/data/hospital'
import '@/styles/doctors.css'

type DaySchedule = {
  day: string
  times: Array<string>
}

function groupSchedule(schedule: Array<DoctorSlot>): Array<DaySchedule> {
  const grouped: Array<DaySchedule> = []

  for (const slot of schedule) {
    const existing = grouped.find((item) => item.day === slot.day)
    if (existing) {
      if (!existing.times.includes(slot.time)) {
        existing.times.push(slot.time)
      }
    } else {
      grouped.push({ day: slot.day, times: [slot.time] })
    }
  }

  return grouped
}

function DoctorCard({ doctor }: { doctor: Doctor }) {
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  const schedule = groupSchedule(doctor.schedule ?? [])

  return (
    <article className="doctor-card">
      <div className="doctor-content">
        <h4>{doctor.name}</h4>
        <span className="specialty">{doctor.specialty}</span>
        <p>
          Consultation at Sonoscan Hospital, {doctor.branch}.
        </p>
        <div
          className="doctor-schedule"
          aria-label={`OPD timings for ${doctor.name}`}
        >
          <div className="doctor-schedule-title">
            <i>
              <CalendarDays
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
            <span>OPD Timings</span>
          </div>
          {schedule.length > 0 ? (
            <ul className="doctor-schedule-list">
              {schedule.map((item) => (
                <li key={item.day}>
                  <span className="schedule-day">{item.day}</span>
                  <span className="schedule-time">
                    {item.times.join(', ')}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="doctor-schedule-empty">
              Call the hospital to confirm timings.
            </p>
          )}
        </div>
        <div className="doctor-meta">
          <div className="experience">
            <i>
              <Award
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
            <span>{doctor.qualification}</span>
          </div>
          <div className="department">
            <i>
              <Building2
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </i>
            <span>{doctor.department}</span>
          </div>
        </div>
        <AppLink to="/test-booking" search={{ tab: 'booking', doctor: doctor.id }} className="btn-appointment">
          Book Appointment
        </AppLink>
      </div>
    </article>
  )
}

export default function DoctorsPage() {
  const navigate = useNavigate()
  const { q, department } = useSearch({ from: '/doctors' })
  const query = q ?? ''
  const activeDepartment = department ?? ''

  const allGroups = groupDoctorsByDepartment(doctors)
  const normalizedQuery = query.trim().toLowerCase()

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesDepartment =
      !activeDepartment || doctor.departmentId === activeDepartment
    const matchesQuery =
      !normalizedQuery ||
      doctor.name.toLowerCase().includes(normalizedQuery) ||
      doctor.qualification.toLowerCase().includes(normalizedQuery) ||
      doctor.specialty.toLowerCase().includes(normalizedQuery) ||
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      doctor.schedule?.some((slot) =>
        slot.day.toLowerCase().includes(normalizedQuery),
      )

    return matchesDepartment && matchesQuery
  })
  const groups = groupDoctorsByDepartment(filteredDoctors)

  const updateFilters = (nextQuery: string, nextDepartment: string) => {
    void navigate({
      to: '/doctors',
      search: {
        q: nextQuery.trim().length > 0 ? nextQuery : undefined,
        department: nextDepartment || undefined,
      },
      replace: true,
    })
  }

  return (
    <main className="main">
      <PageTitle
        heading="Our Doctors"
        current="Doctors"
        description="Consultants and specialists at Sonoscan Hospital, Malda. Browse doctors department wise with OPD days and timings."
        backgroundImage="/assets/img/departments/hero-general-medicine.jpg"
      />

      <section id="doctors" className="doctors section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="doctor-directory-toolbar">
            <div className="doctor-directory-search">
              <i>
                <Search
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </i>
              <Input
                type="search"
                value={query}
                onChange={(event) =>
                  updateFilters(event.target.value, activeDepartment)
                }
                placeholder="Search by doctor name or qualification"
                aria-label="Search doctors"
              />
            </div>
            <div className="doctor-directory-select">
              <i>
                <Filter
                  className="h-[1em] w-[1em]"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </i>
              <Select
                value={activeDepartment}
                onChange={(event) =>
                  updateFilters(query, event.target.value)
                }
                aria-label="Filter doctors by department"
              >
                <option value="">All Departments ({doctors.length})</option>
                {allGroups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name} ({group.doctors.length})
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div
            className="doctor-department-chips"
            role="group"
            aria-label="Browse departments"
          >
            <button
              type="button"
              className={`doctor-department-chip${activeDepartment === '' ? ' active' : ''}`}
              onClick={() => updateFilters(query, '')}
            >
              All Departments <span>{doctors.length}</span>
            </button>
            {allGroups.map((group) => (
              <button
                type="button"
                key={group.id}
                className={`doctor-department-chip${activeDepartment === group.id ? ' active' : ''}`}
                onClick={() =>
                  updateFilters(
                    query,
                    activeDepartment === group.id ? '' : group.id,
                  )
                }
              >
                {group.name} <span>{group.doctors.length}</span>
              </button>
            ))}
          </div>

          <div className="doctor-directory-summary" role="status">
            Showing <strong>{filteredDoctors.length}</strong> of{' '}
            <strong>{doctors.length}</strong>{' '}
            {doctors.length === 1 ? 'doctor' : 'doctors'}
            {activeDepartment &&
              ` in ${allGroups.find((group) => group.id === activeDepartment)?.name ?? 'this department'}`}
            {normalizedQuery && ` matching “${query.trim()}”`}
          </div>

          {groups.length === 0 ? (
            <div className="doctor-empty-state">
              <h3>No doctors found</h3>
              <p>Try another doctor name, qualification or department.</p>
              <button
                type="button"
                className="doctor-clear-filters"
                onClick={() => updateFilters('', '')}
              >
                Clear filters
              </button>
            </div>
          ) : (
            groups.map((group) => (
              <section
                key={group.id}
                id={`department-${group.id}`}
                className="doctor-department"
              >
                <div className="doctor-department-header">
                  <div>
                    <h2>{group.name}</h2>
                    <p>
                      {group.doctors.length}{' '}
                      {group.doctors.length === 1 ? 'doctor' : 'doctors'}{' '}
                      available
                    </p>
                  </div>
                  <span className="doctor-department-count">
                    {group.doctors.length}
                  </span>
                </div>
                <div className="flex flex-wrap -mx-3 gap-y-6">
                  {group.doctors.map((doctor, index) => (
                    <div
                      className="px-3 w-full lg:w-1/4 md:w-1/2"
                      data-aos="fade-up"
                      data-aos-delay={String(50 + (index % 4) * 75)}
                      key={doctor.id}
                    >
                      <DoctorCard doctor={doctor} />
                    </div>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </section>
    </main>
  )
}
