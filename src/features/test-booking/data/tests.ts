export type TestCategory = 'Pathology Tests' | 'Radiology Tests' | 'Others'

export type LabTest = {
  id: string
  name: string
  category: TestCategory
}

export const cities = ['Kolkata', 'Malda', 'Balurghat', 'Gangarampur'] as const

export type City = (typeof cities)[number]

export const testCategories: Array<TestCategory> = [
  'Pathology Tests',
  'Radiology Tests',
  'Others',
]

export const labTests: Array<LabTest> = [
  {
    id: 'vitamin-d-25-hydroxy',
    name: 'Vitamin D-25 Hydroxy',
    category: 'Pathology Tests',
  },
  { id: 'hba1c-hplc', name: 'HbA1c (HPLC)', category: 'Pathology Tests' },
  {
    id: 'complete-haemogram',
    name: 'Complete Haemogram',
    category: 'Pathology Tests',
  },
  { id: 'lipid-profile', name: 'Lipid Profile', category: 'Pathology Tests' },
  {
    id: 'liver-function-test',
    name: 'Liver Function Test',
    category: 'Pathology Tests',
  },
  { id: 't3-t4-tsh', name: 'T3 T4 TSH', category: 'Pathology Tests' },
  {
    id: 'kidney-function-test',
    name: 'Kidney Function Test',
    category: 'Pathology Tests',
  },
  {
    id: 'blood-sugar-fasting',
    name: 'Blood Sugar (Fasting)',
    category: 'Pathology Tests',
  },
  {
    id: 'usg-whole-abdomen',
    name: 'USG of Whole Abdomen',
    category: 'Radiology Tests',
  },
  { id: 'usg-pelvis', name: 'USG of Pelvis', category: 'Radiology Tests' },
  { id: 'x-ray-chest', name: 'X-Ray Chest', category: 'Radiology Tests' },
  { id: 'ct-scan', name: 'CT Scan', category: 'Radiology Tests' },
  { id: 'mri-scan', name: 'MRI Scan', category: 'Radiology Tests' },
  { id: 'tmt', name: 'TMT (Treadmill Test)', category: 'Others' },
  { id: 'bmd-whole-body', name: 'BMD of Whole Body', category: 'Others' },
  { id: 'ecg', name: 'ECG', category: 'Others' },
]

export const popularTests = [
  'vitamin-d-25-hydroxy',
  'hba1c-hplc',
  'complete-haemogram',
  'usg-whole-abdomen',
  'tmt',
  'lipid-profile',
  'liver-function-test',
  't3-t4-tsh',
  'bmd-whole-body',
].map((id) => labTests.find((test) => test.id === id)!)
