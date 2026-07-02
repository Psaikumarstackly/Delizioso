import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { menuCategories, menuItems } from '../data/siteData'
import MenuCard from './MenuCard'

const PAGE_SIZE = 6

export default function PopularMenu() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0])
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(menuItems.length / PAGE_SIZE))
  const visibleItems = menuItems.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const handleCategoryClick = (category) => {
    setActiveCategory(category)
    setPage(1)
  }

  return (
    <section id="menu" className="section-x py-16 lg:py-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-dark text-center mb-10">
          Our popular menu
        </h2>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`text-sm font-medium px-6 py-2.5 rounded-full transition-colors ${
                activeCategory === category
                  ? 'bg-dark text-white'
                  : 'bg-black/5 text-dark/60 hover:bg-black/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {visibleItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            aria-label="Previous page"
            className="w-9 h-9 flex items-center justify-center rounded-full text-dark/50 hover:bg-black/5 disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              aria-label={`Go to page ${i + 1}`}
              aria-current={page === i + 1 ? 'page' : undefined}
              className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition-colors ${
                page === i + 1
                  ? 'bg-primary text-white'
                  : 'text-dark/50 hover:bg-black/5'
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            aria-label="Next page"
            className="w-9 h-9 flex items-center justify-center rounded-full text-dark/50 hover:bg-black/5 disabled:opacity-30 transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
