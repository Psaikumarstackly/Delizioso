import { Star } from 'lucide-react'

export default function MenuCard({ item }) {
  return (
    <div className="bg-white rounded-3xl border border-black/5 shadow-sm hover:shadow-lg transition-shadow p-5 flex flex-col">
      <img
        src={item.image}
        alt={item.name}
        className="w-full aspect-square object-cover rounded-2xl mb-4"
        loading="lazy"
      />
      <h3 className="font-display font-semibold text-lg text-dark mb-1">
        {item.name}
      </h3>
      <div className="flex items-center gap-0.5 mb-2" aria-label={`Rated ${item.rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < item.rating ? 'fill-primary text-primary' : 'text-dark/20'}
          />
        ))}
      </div>
      <p className="text-sm text-dark/50 mb-4 flex-1">{item.description}</p>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-dark">${item.price.toFixed(2)}</span>
        <button className="bg-primary text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-primary-600 transition-colors">
          Order now
        </button>
      </div>
    </div>
  )
}
