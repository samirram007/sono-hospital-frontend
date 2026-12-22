import { HeartPulse, Search, User } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'
import type { FormEvent } from 'react'

import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { groupDoctorsByDepartment } from '@/data/hospital'

export function DoctorSearchForm() {
  const navigate = useNavigate()
  const departmentGroups = groupDoctorsByDepartment()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const doctorName = String(formData.get('doctor_name') ?? '').trim()
    const department = String(formData.get('specialty') ?? '')

    void navigate({
      to: '/doctors',
      search: {
        q: doctorName.length > 0 ? doctorName : undefined,
        department: department.length > 0 ? department : undefined,
      },
    })
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-input-group">
        <div className="input-wrapper">
          <i>
            <User
              className="h-[1em] w-[1em]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </i>
          <Input
            type="text"
            name="doctor_name"
            placeholder="Enter doctor name"
            aria-label="Doctor name"
          />
        </div>
        <div className="select-wrapper">
          <i>
            <HeartPulse
              className="h-[1em] w-[1em]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </i>
          <Select name="specialty" aria-label="Specialty">
            <option value="">All Specialties</option>
            {departmentGroups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </Select>
        </div>
        <button type="submit" className="search-btn">
          <i>
            <Search
              className="h-[1em] w-[1em]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </i>
          Find Doctors
        </button>
      </div>
    </form>
  )
}
