import { Twitter, Instagram, Facebook } from 'lucide-react'
import { footerLinks, contactInfo } from '../data/siteData'

export default function Footer() {
  return (
    <footer id="contact" className="bg-dark-900 text-white/70 pt-16 pb-8">
      <div className="section-x max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand */}
        <div>
          <a href="#home" className="flex items-center gap-2 mb-4">
            <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-display font-bold text-lg">
              D
            </span>
            <span className="font-display font-bold text-lg text-white">
              Delizi<span className="text-primary">oso</span>
            </span>
          </a>
          <p className="text-sm leading-relaxed mb-5">
            Vivamus gravida morbi sapien facilisis tortor nebu cum duis
            tempor.
          </p>
          <div className="flex gap-3">
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
            >
              <Twitter size={16} />
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
            >
              <Facebook size={16} />
            </a>
          </div>
        </div>

        {/* Page links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Page</h4>
          <ul className="space-y-2 text-sm">
            {footerLinks.page.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-primary transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Information links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Information</h4>
          <ul className="space-y-2 text-sm">
            {footerLinks.information.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-primary transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Get in touch</h4>
          <ul className="space-y-2 text-sm">
            <li>{contactInfo.address}</li>
            <li>{contactInfo.email}</li>
            <li>{contactInfo.phone}</li>
          </ul>
        </div>
      </div>

      <div className="section-x max-w-7xl mx-auto pt-6 border-t border-white/10 text-center text-xs text-white/40">
        Copyright &copy; {new Date().getFullYear()} Delizioso
      </div>
    </footer>
  )
}
