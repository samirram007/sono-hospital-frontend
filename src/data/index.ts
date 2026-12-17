import { initHospitalData } from './hospital'
import { initAboutData } from '@/features/about/data/about'
import { initFaqData } from '@/features/faq/data/faq'
import { initGalleryData } from '@/features/gallery/data/gallery'
import { initHomeData } from '@/features/home/data/home'
import { initSearchData } from '@/features/search/data/search'
import { initTestimonialsData } from '@/features/testimonials/data/testimonials'

/**
 * Loads every JSON file from `public/data` before the app renders.
 * Search data is built after hospitals and FAQs so it can reuse them.
 */
export async function loadSiteData() {
  await initHospitalData()
  await Promise.all([
    initHomeData(),
    initGalleryData(),
    initFaqData(),
    initTestimonialsData(),
    initAboutData(),
  ])
  await initSearchData()
}
