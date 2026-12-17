import { loadJson } from '@/data/loader'

export type Faq = {
  question: string
  answer: string
}

type FaqJson = {
  faqs: Array<Faq>
}

export let faqs: Array<Faq> = []

export async function initFaqData() {
  const data = await loadJson<FaqJson>('faq.json')
  faqs = data.faqs
}
