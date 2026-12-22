import { useState } from 'react'
import { CalendarDays, Phone, Search } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { doctors, groupDoctorsByDepartment } from '@/data/hospital'
import {
  dayNames,
  formatOpdDate,
  getDayCode,
  todayIsoDate,
} from '@/features/test-booking/data/opd'

type DoctorScheduleExplorerProps = {
  onRequestCallback: (doctorId: string, date: string) => void
  onBookSlot: (doctorId: string, date: string) => void
}

export function DoctorScheduleExplorer({
  onRequestCallback,
  onBookSlot,
}: DoctorScheduleExplorerProps) {
  const today = todayIsoDate()
  const [date, setDate] = useState(today)
  const [departmentId, setDepartmentId] = useState('')
  const [query, setQuery] = useState('')
  const [showAllDays, setShowAllDays] = useState(false)

  const departmentGroups = groupDoctorsByDepartment(doctors)
  const dayCode = getDayCode(date)
  const dayName = dayNames[dayCode] ?? 'the selected day'
  const normalizedQuery = query.trim().toLowerCase()

  const visibleDoctors = doctors.filter((doctor) => {
    const matchesDepartment =
      !departmentId || doctor.departmentId === departmentId
    const matchesQuery =
      !normalizedQuery ||
      doctor.name.toLowerCase().includes(normalizedQuery) ||
      doctor.specialty.toLowerCase().includes(normalizedQuery) ||
      doctor.qualification.toLowerCase().includes(normalizedQuery)
    const matchesDay =
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      showAllDays || doctor.schedule?.some((slot) => slot.day === dayCode)

    return matchesDepartment && matchesQuery && matchesDay
  })

  const resetFilters = () => {
    setDepartmentId('')
    setQuery('')
    setShowAllDays(false)
  }

  return (
    <div className="opd-schedule">
      <div className="opd-toolbar">
        <div className="opd-field">
          <label htmlFor="opd-schedule-date">Preferred Date</label>
          <Input
            id="opd-schedule-date"
            type="date"
            className="opd-control"
            value={date}
            min={today}
            onChange={(event) => {
              setDate(event.target.value)
              setShowAllDays(false)
            }}
          />
        </div>

        <div className="opd-field">
          <label htmlFor="opd-schedule-department">Department</label>
          <Select
            id="opd-schedule-department"
            className="opd-control"
            value={departmentId}
            onChange={(event) => setDepartmentId(event.target.value)}
          >
            <option value="">All Departments</option>
            {departmentGroups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name} ({group.doctors.length})
              </option>
            ))}
          </Select>
        </div>

        <div className="opd-field">
          <label htmlFor="opd-schedule-search">Search Doctor</label>
          <div className="opd-search-input">
            <Search
              className="h-[1em] w-[1em]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <Input
              id="opd-schedule-search"
              type="search"
              className="opd-control"
              placeholder="Doctor name or speciality"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="opd-results-meta">
        <p>
          Showing <strong>{visibleDoctors.length}</strong>{' '}
          {visibleDoctors.length === 1 ? 'doctor' : 'doctors'}{' '}
          {showAllDays
            ? 'across all OPD days'
            : `available on ${formatOpdDate(date)}`}
        </p>
        <button
          type="button"
          className="opd-toggle-days"
          onClick={() => setShowAllDays((current) => !current)}
        >
          {showAllDays ? 'Show selected day only' : 'Show all OPD days'}
        </button>
      </div>

      {visibleDoctors.length === 0 ? (
        <div className="opd-empty-state">
          <span className="opd-empty-icon" aria-hidden="true">
            <CalendarDays className="h-[1em] w-[1em]" strokeWidth={1.8} />
          </span>
          <h3>No doctors found</h3>
          <p>
            {showAllDays
              ? 'Try another department, doctor name or date.'
              : `No OPD is listed on ${dayName} with these filters. Choose another date or view all OPD days.`}
          </p>
          <div className="opd-empty-actions">
            {!showAllDays && (
              <button
                type="button"
                className="opd-card-btn opd-card-btn-primary"
                onClick={() => setShowAllDays(true)}
              >
                Show all OPD days
              </button>
            )}
            <button
              type="button"
              className="opd-card-btn opd-card-btn-ghost"
              onClick={resetFilters}
            >
              Clear filters
            </button>
          </div>
        </div>
      ) : (
        <div className="opd-doctor-grid">
          {visibleDoctors.map((doctor) => {
            const availableOnDate =
              dayCode !== '' &&
              // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
              doctor.schedule?.some((slot) => slot.day === dayCode)

            return (
              <article key={doctor.id} className="opd-doctor-card">
                <div className="opd-doctor-top">
                  <div>
                    <h4>{doctor.name}</h4>
                    <span className="opd-doctor-specialty">
                      {doctor.specialty}
                    </span>
                    <p className="opd-doctor-qualification">
                      {doctor.qualification}
                    </p>
                  </div>
                  <span className="opd-doctor-branch">{doctor.branch}</span>
                </div>

                <div className="opd-schedule-chips">
                  {/* eslint-disable-next-line @typescript-eslint/no-unnecessary-condition */}
                  {doctor.schedule?.map((slot) => (
                    <span
                      key={`${slot.day}-${slot.time}`}
                      className={
                        slot.day === dayCode
                          ? 'opd-schedule-chip is-selected-day'
                          : 'opd-schedule-chip'
                      }
                    >
                      {slot.day} · {slot.time}
                    </span>
                  ))}
                </div>

                <div className="opd-doctor-actions">
                  <button
                    type="button"
                    className="opd-card-btn opd-card-btn-ghost"
                    onClick={() => onRequestCallback(doctor.id, date)}
                  >
                    <Phone
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    Request Callback
                  </button>
                  <button
                    type="button"
                    className="opd-card-btn opd-card-btn-primary"
                    disabled={!availableOnDate}
                    title={
                      availableOnDate
                        ? 'Book an advance slot'
                        : 'Not available on the selected date'
                    }
                    onClick={() => onBookSlot(doctor.id, date)}
                  >
                    <CalendarDays
                      className="h-[1em] w-[1em]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    Book Slot
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
