import { HomeSearchSection } from '@/features/search/components/HomeSearchSection'
import { doctors, hospitalInfo } from '@/data/hospital'
import { homeData } from '@/features/home/data/home'
import { HeroSection } from '@/features/home/components/HeroSection'
import { AboutSection } from '@/features/home/components/AboutSection'
import { FeaturedDepartmentsSection } from '@/features/home/components/FeaturedDepartmentsSection'
import { FeaturedServicesSection } from '@/features/home/components/FeaturedServicesSection'
import { FindADoctorSection } from '@/features/home/components/FindADoctorSection'
import { CallToActionSection } from '@/features/home/components/CallToActionSection'
const isVisible:Boolean=false
export default function HomePage() {
  const { hero, about, featuredDoctors } = homeData

  return (
    <main className="main">
      <HeroSection hero={hero} hospitalPhone={hospitalInfo.phone} />
      {isVisible && <HomeSearchSection />}
      <FindADoctorSection
      doctors={doctors}
        featuredDoctorIds={featuredDoctors}
      />
      <AboutSection about={about} />
      <FeaturedDepartmentsSection />
      <FeaturedServicesSection />
      <CallToActionSection hospitalInfo={hospitalInfo} />
    </main>
  )
}
