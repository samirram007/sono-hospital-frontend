import { loadJson } from './loader'

export type HospitalInfo = {
  name: string
  legalName: string
  tagline: string
  email: string
  privacyEmail: string
  phone: string
  phoneAlt: string
  phoneHref: string
  phoneAltHref: string
  address: string
  addressShort: string
  mapQuery: string
  since: number
  patientVolume: string
}

export type Branch = {
  name: string
  detail: string
}

export type Centre = {
  id: string
  name: string
  type?: string
  address: string
  phones: Array<string>
  email?: string
  website?: string
  note?: string
}

export type HospitalService = {
  title: string
  description: string
  icon: string
}

export type Department = {
  id: string
  name: string
  shortName: string
  icon: string
  image: string
  specialityImage: string
  heroImage: string
  badge: string
  title: string
  intro: string
  highlights: Array<{ value: string; label: string }>
  summary: string
  features: Array<string>
  services: Array<HospitalService>
}

export type DoctorSlot = {
  day: string
  time: string
}

export type Doctor = {
  id: string
  name: string
  qualification: string
  specialty: string
  department: string
  departmentId: string
  branch: string
  schedule: Array<DoctorSlot>
}

export type DoctorDepartmentGroup = {
  id: string
  name: string
  doctors: Array<Doctor>
}

export type ServiceItem = {
  id: string
  name: string
  icon: string
  image: string
  description: string
  features: Array<string>
  departmentId: string
}

export type TechnologyItem = {
  label: string
  title: string
  note: string
  icon: string
}

type HospitalJson = {
  info: HospitalInfo
  branches: Array<Branch>
  centres: Array<Centre>
  otherUnits: Array<Centre>
  departments: Array<Department>
  doctors: Array<Doctor>
  services: Array<ServiceItem>
  facilities: Array<string>
  technologyInfrastructure: Array<TechnologyItem>
}

export let hospitalInfo = {} as HospitalInfo
export let branches: Array<Branch> = []
export let centres: Array<Centre> = []
export let otherUnits: Array<Centre> = []
export let departments: Array<Department> = []
export let doctors: Array<Doctor> = []
export let services: Array<ServiceItem> = []
export let facilities: Array<string> = []
export let technologyInfrastructure: Array<TechnologyItem> = []

export async function initHospitalData() {
  const data = await loadJson<HospitalJson>('hospital.json')
  hospitalInfo = data.info
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  branches = data.branches ?? []
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  centres = data.centres ?? []
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  otherUnits = data.otherUnits ?? []
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  departments = data.departments ?? []
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  doctors = data.doctors ?? []
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  services = data.services ?? []
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  facilities = data.facilities ?? []
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  technologyInfrastructure = data.technologyInfrastructure ?? []
}

export function findDepartment(id: string | undefined) {
  return departments.find((department) => department.id === id)
}

export function findService(id: string | undefined) {
  return services.find((service) => service.id === id)
}

export function getDepartment(id: string | undefined) {
  return findDepartment(id) ?? departments[0]
}

export function groupDoctorsByDepartment(
  list: Array<Doctor> = doctors,
): Array<DoctorDepartmentGroup> {
  const groups = new Map<string, DoctorDepartmentGroup>()

  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  if (!list) return []

  for (const doctor of list) {
    const group = groups.get(doctor.departmentId) ?? {
      id: doctor.departmentId,
      name: doctor.department,
      doctors: [],
    }
    group.doctors.push(doctor)
    groups.set(doctor.departmentId, group)
  }

  return Array.from(groups.values())
}
