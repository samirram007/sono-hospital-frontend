import { loadJson } from '@/data/loader'

export type AboutValue = {
  icon: string
  title: string
  text: string
}

export type AboutStat = {
  value: number
  label: string
}

type AboutJson = {
  values: Array<AboutValue>
  stats: Array<AboutStat>
}

export let aboutValues: Array<AboutValue> = []
export let aboutStats: Array<AboutStat> = []

export async function initAboutData() {
  const data = await loadJson<AboutJson>('about.json')
  aboutValues = data.values
  aboutStats = data.stats
}
