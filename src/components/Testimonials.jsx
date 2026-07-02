import { testimonials } from '../data/siteData'

export default function Testimonials() {
  const testimonial = testimonials[0]

  return (
    <section id="testimonials" className="bg-cream py-16 lg:py-24 relative overflow-hidden">
      <div className="section-x max-w-3xl mx-auto text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-12">
          Our customers say
        </h2>

        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-20 h-20 rounded-full object-cover mx-auto mb-5"
        />
        <h3 className="font-display font-semibold text-lg text-dark">
          {testimonial.name}
        </h3>
        <p className="text-sm text-dark/50 mb-6">{testimonial.role}</p>
        <p className="text-dark/60 max-w-xl mx-auto leading-relaxed">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        {/* Dot indicators */}
        <div className="flex items-center justify-center gap-3 mt-10">
          {[1, 2, 3, 4, 5].map((_, i) => (
            <span
              key={i}
              className={`rounded-full ${
                i === 2
                  ? 'w-4 h-4 border-2 border-primary'
                  : 'w-3 h-3 bg-dark/10'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
