import { loadJson } from '@/data/loader'

export type Commitment = {
  title: string
  text: string
}

type TestimonialsJson = {
  commitments: Array<Commitment>
}

export let commitments: Array<Commitment> = []

export async function initTestimonialsData() {
  const data = await loadJson<TestimonialsJson>('testimonials.json')
  commitments = data.commitments
}
