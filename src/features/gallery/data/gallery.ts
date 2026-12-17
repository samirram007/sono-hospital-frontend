import { loadJson } from '@/data/loader'

export type GalleryCategory =
  | 'All'
  | 'Wards'
  | 'Operation Theatres'
  | 'ICU'
  | 'Dialysis'
  | 'Cabins'
  | 'Videos'
export type GalleryAspect = 'portrait' | 'landscape' | 'square' | 'video'
export type GallerySize = 'feature' | 'tall' | 'wide' | 'standard'

type GalleryBase = {
  id: string
  title: string
  category: Exclude<GalleryCategory, 'All'>
  aspect: GalleryAspect
  size?: GallerySize
}

export type GalleryImage = GalleryBase & {
  kind: 'image'
  src: string
}

export type GalleryVideo = GalleryBase & {
  kind: 'video'
  poster: string
  videoId: string
}

export type GalleryItem = GalleryImage | GalleryVideo

type GalleryJson = {
  categories: Array<GalleryCategory>
  items: Array<GalleryItem>
}

export let galleryCategories: Array<GalleryCategory> = []
export let galleryItems: Array<GalleryItem> = []

export async function initGalleryData() {
  const data = await loadJson<GalleryJson>('gallery.json')
  galleryCategories = data.categories
  galleryItems = data.items
}
