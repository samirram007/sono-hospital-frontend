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
  badge: string
  title: string
  intro: string
  highlights: Array<{ value: string; label: string }>
  summary: string
  features: Array<string>
  services: Array<HospitalService>
}

export type Doctor = {
  id: string
  name: string
  qualification: string
  specialty: string
  department: string
  branch: string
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
  departments: Array<Department>
  doctors: Array<Doctor>
  services: Array<ServiceItem>
  facilities: Array<string>
  technologyInfrastructure: Array<TechnologyItem>
}

export let hospitalInfo = {} as HospitalInfo
export let branches: Array<Branch> = []
export let departments: Array<Department> = []
export let doctors: Array<Doctor> = []
export let services: Array<ServiceItem> = []
export let facilities: Array<string> = []
export let technologyInfrastructure: Array<TechnologyItem> = []

export async function initHospitalData() {
  const data = await loadJson<HospitalJson>('hospital.json')
  hospitalInfo = data.info
  branches = data.branches
  departments = data.departments
  doctors = data.doctors
  services = data.services
  facilities = data.facilities
  technologyInfrastructure = data.technologyInfrastructure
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
