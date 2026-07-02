import { useState } from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { navLinks } from '../data/siteData'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-black/5">
      <div className="section-x flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-display font-bold text-lg">
            D
          </span>
          <span className="font-display font-bold text-lg text-dark">
            Delizi<span className="text-primary">oso</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-dark/70 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-5">
          <button aria-label="View cart" className="relative text-dark/80 hover:text-primary transition-colors">
            <ShoppingCart size={22} />
            <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-primary text-white text-[10px] flex items-center justify-center">
              0
            </span>
          </button>
          <button className="bg-secondary text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-secondary/90 transition-colors">
            Log in
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-dark"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="lg:hidden bg-white border-t border-black/5 px-6 pb-6 pt-2 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm font-medium text-dark/70 hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button className="w-full bg-secondary text-white text-sm font-semibold px-6 py-3 rounded-full hover:bg-secondary/90 transition-colors">
            Log in
          </button>
        </div>
      )}
    </header>
  )
}
