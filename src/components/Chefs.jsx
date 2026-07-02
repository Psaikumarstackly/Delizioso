import { chefs } from '../data/siteData'

export default function Chefs() {
  return (
    <section className="section-x py-16 lg:py-24">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-12">
          Our greatest chef
        </h2>

        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {chefs.map((chef) => (
            <div key={chef.id} className="text-left">
              <img
                src={chef.image}
                alt={chef.name}
                className="w-full aspect-[3/4] object-cover rounded-3xl mb-4"
                loading="lazy"
              />
              <h3 className="font-display font-semibold text-lg text-dark">
                {chef.name}
              </h3>
              <p className="text-sm text-dark/50">{chef.role}</p>
            </div>
          ))}
        </div>

        <button className="bg-primary text-white text-sm font-semibold px-8 py-3.5 rounded-full hover:bg-primary-600 transition-colors">
          View all
        </button>
      </div>
    </section>
  )
}
