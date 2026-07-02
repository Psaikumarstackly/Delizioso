import { openHours } from '../data/siteData'
import Background from '../assets/Background.png'

export default function OpenHours() {
  return (
    <section id="order" className="section-x pb-16 lg:pb-24">
      <div
        className="max-w-6xl mx-auto rounded-[2.5rem] overflow-hidden relative bg-cover bg-center px-8 py-14 sm:px-14 sm:py-20"
        style={{
          backgroundImage:
            `linear-gradient(rgba(10,8,6,0.75), rgba(10,8,6,0.75)), url(${Background})`,
        }}
      >
        <div className="relative z-10 max-w-lg">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            we are open from
          </h2>
          <p className="text-primary font-semibold text-lg mb-4">
            {openHours.days}
          </p>
          <div className="text-white/80 text-sm space-y-1 mb-8">
            <p>Lunch : Mon-Sun &nbsp; {openHours.lunch}</p>
            <p>Dinner : &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {openHours.dinner}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#order"
              className="bg-primary text-white text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-primary-600 transition-colors"
            >
              Order now
            </a>
            <a
              href="#reservation"
              className="bg-white text-dark text-sm font-semibold px-7 py-3.5 rounded-full hover:bg-white/90 transition-colors"
            >
              Reservation
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
