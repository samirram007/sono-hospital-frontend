import { loadJson } from '@/data/loader'

export type HomeStat = {
  value: number
  suffix?: string
  label: string
}

export type HomeCta = {
  label: string
  to: string
}

export type HomeJson = {
  hero: {
    badges: Array<{ icon: string; label: string }>
    heading: string
    headingHighlight: string
    description: string
    stats: Array<HomeStat>
    primaryCta: HomeCta
    secondaryCta: HomeCta
    emergencyLabel: string
    image: string
    imageAlt: string
    emergencyCard: { title: string; text: string; note: string }
    sinceCard: { title: string; text: string }
  }
  about: {
    heading: string
    lead: string
    paragraphs: Array<string>
    stats: Array<HomeStat>
    cta: HomeCta
    image: string
    imageAlt: string
    floatingCard: { title: string; text: string; icon: string }
    experienceBadge: { years: string; text: string }
  }
  featuredDoctors: Array<string>
}

export let homeData = {} as HomeJson

export async function initHomeData() {
  homeData = await loadJson<HomeJson>('home.json')
}
