import { PageTitle } from '@/components/common/PageTitle'
import { GalleryGrid } from '@/features/gallery/components/GalleryGrid'

export default function GalleryPage() {
  return (
    <main className="main">
      <PageTitle
        heading="Gallery"
        current="Gallery"
        backgroundImage="/assets/img/departments/hero-icu.jpg"
      />

      <section id="gallery" className="gallery section">
        <div
          className="container gallery-modern"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <GalleryGrid />
        </div>
      </section>
    </main>
  )
}
