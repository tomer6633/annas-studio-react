import { Link } from 'react-router-dom'
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-dark/95 backdrop-blur-sm border-b border-brand-rose/20">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="font-oswald text-xl font-semibold tracking-widest text-brand-rose uppercase">Anna's Studio</Link>
        <a href="tel:+15199368116" className="font-inter text-sm text-brand-cream/80 hover:text-brand-rose transition-colors">
          📞 (519) 936-8116
        </a>
      </div>
    </nav>
  )
}
