import { useState } from 'react'
import { CalendarDays, Clock, Phone } from 'lucide-react'

import { PageTitle } from '@/components/common/PageTitle'
import { hospitalInfo } from '@/data/hospital'
import { DoctorScheduleExplorer } from '@/features/test-booking/components/DoctorScheduleExplorer'
import { OpdBookingForm } from '@/features/test-booking/components/OpdBookingForm'
import { OpdCallbackForm } from '@/features/test-booking/components/OpdCallbackForm'
import '@/styles/opd-booking.css'

type TabKey = 'schedule' | 'callback' | 'booking'

const tabs: Array<{
  key: TabKey
  label: string
  icon: typeof CalendarDays
}> = [
  { key: 'schedule', label: 'Doctor Schedule', icon: CalendarDays },
  { key: 'callback', label: 'Request Callback', icon: Phone },
  { key: 'booking', label: 'Book with OTP', icon: Clock },
]

function getInitialTab(): TabKey {
  const tab = new URLSearchParams(window.location.search).get('tab')
  return tab === 'callback' || tab === 'booking' ? tab : 'schedule'
}

export default function TestBookingPage() {
  const [activeTab, setActiveTab] = useState<TabKey>(getInitialTab)
  const [selection, setSelection] = useState({ doctorId: '', date: '' })

  const openCallback = (doctorId: string, date: string) => {
    setSelection({ doctorId, date })
    setActiveTab('callback')
  }

  const openBooking = (doctorId: string, date: string) => {
    setSelection({ doctorId, date })
    setActiveTab('booking')
  }

  return (
    <main className="main">
      <PageTitle
        heading="OPD Doctor Schedule & Booking"
        current="Test Booking"
        description="View OPD doctor schedules by date and department, request a callback or book an advance consultation slot."
        backgroundImage="/assets/img/departments/hero-general-medicine.jpg"
      />

      <section id="opd-booking" className="opd-page section">
        <div className="opd-page-decor" aria-hidden="true">
          <span className="opd-page-orb opd-page-orb-1" />
          <span className="opd-page-orb opd-page-orb-2" />
        </div>

        <div className="container">
          <div className="opd-page-header" data-aos="fade-up">
            <span className="opd-page-eyebrow">OPD Appointments</span>
            <h2>Plan your visit with our OPD team</h2>
            <p>
              Check doctor schedules by date and department, request a callback
              or book a consultation slot with OTP.
            </p>
          </div>

          <div
            className="opd-tabs"
            role="tablist"
            aria-label="OPD booking options"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon
              const selected = activeTab === tab.key
              return (
                <button
                  key={tab.key}
                  id={`opd-tab-${tab.key}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="opd-tab-panel"
                  className={`opd-tab${selected ? ' active' : ''}`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  <Icon
                    className="h-[1em] w-[1em]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div
            id="opd-tab-panel"
            className={`opd-panel${
              activeTab === 'schedule' ? ' opd-panel--schedule' : ' opd-panel--form'
            }`}
            role="tabpanel"
            aria-labelledby={`opd-tab-${activeTab}`}
            data-aos="fade-up"
            data-aos-delay="150"
          >
            {activeTab === 'schedule' && (
              <DoctorScheduleExplorer
                onRequestCallback={openCallback}
                onBookSlot={openBooking}
              />
            )}
            {activeTab === 'callback' && (
              <OpdCallbackForm
                key={`callback-${selection.doctorId}-${selection.date}`}
                initialDoctorId={selection.doctorId}
                initialDate={selection.date}
              />
            )}
            {activeTab === 'booking' && (
              <OpdBookingForm
                key={`booking-${selection.doctorId}-${selection.date}`}
                initialDoctorId={selection.doctorId}
                initialDate={selection.date}
              />
            )}
          </div>

          <div className="opd-help-strip" data-aos="fade-up">
            <div>
              <strong>Need help with an OPD booking?</strong>
              <span>
                Call our help desk at {hospitalInfo.phone} or{' '}
                {hospitalInfo.phoneAlt}.
              </span>
            </div>
            <a href={hospitalInfo.phoneHref} className="opd-help-call">
              <Phone
                className="h-[1em] w-[1em]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
