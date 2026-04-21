import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { business } from '../data/BusinessData'

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        heroRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('opacity-100', '!translate-y-0')
        }
      }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="pb-20 md:pb-0">
      {/* Hero */}
      <section className="relative h-screen overflow-hidden">
        <div ref={heroRef} className="absolute inset-0 scale-110">
          <img src={business.heroImage} alt="Anna's Studio" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/60 via-brand-dark/30 to-brand-dark" />
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <p className="font-inter text-brand-rose text-sm tracking-[0.3em] uppercase mb-4">Hamilton Road, London ON</p>
          <h1 className="font-oswald text-5xl md:text-7xl font-bold text-brand-cream mb-6 leading-tight">{business.name}</h1>
          <p className="font-inter text-xl text-brand-cream/80 mb-8 max-w-lg">{business.tagline}</p>
          <div className="flex items-center gap-2 mb-8">
            <span className="text-brand-rose text-xl">{'★'.repeat(5)}</span>
            <span className="font-inter text-brand-cream/70">{business.rating} stars · {business.reviewCount}+ reviews</span>
          </div>
          <a href="tel:+15199368116" className="bg-brand-rose text-brand-dark font-oswald font-semibold px-10 py-4 text-lg uppercase tracking-widest hover:bg-brand-cream transition-colors">
            📞 Book Now
          </a>
        </div>
      </section>

      {/* About */}
      <section className="fade-in opacity-0 translate-y-8 transition-all duration-700 max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="font-oswald text-4xl text-brand-rose uppercase tracking-wider mb-6">Old East Village's Favourite Studio</h2>
        <p className="font-inter text-brand-cream/80 text-lg leading-relaxed">{business.description}</p>
        <div className="mt-8 p-6 border border-brand-rose/30 bg-brand-rose/5">
          <p className="font-inter text-brand-cream/90 italic text-lg">"{business.keyInsight}"</p>
          <p className="font-inter text-brand-rose mt-3 text-sm tracking-wider">— {business.keyInsightAuthor}, Google Review</p>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-oswald text-4xl text-center text-brand-rose uppercase tracking-wider mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {business.services.map((service) => (
            <div key={service.id} className="fade-in opacity-0 translate-y-8 transition-all duration-700 group bg-brand-mid/30 border border-brand-rose/20 hover:border-brand-rose/60 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="font-inter text-brand-rose text-sm font-semibold">{service.price}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-oswald text-2xl text-brand-cream uppercase mb-2">{service.name}</h3>
                <p className="font-inter text-brand-cream/70 text-sm mb-4">{service.description}</p>
                <Link to={`/service/${service.id}`} className="inline-block font-inter text-brand-rose text-sm border border-brand-rose/40 px-4 py-2 hover:bg-brand-rose hover:text-brand-dark transition-colors">
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-rose/10 border-y border-brand-rose/20 py-16 text-center px-4">
        <h2 className="font-oswald text-4xl text-brand-cream uppercase tracking-wider mb-4">Ready for a Fresh Look?</h2>
        <p className="font-inter text-brand-cream/70 mb-8">Call Anna's Studio today — walk-ins welcome.</p>
        <a href="tel:+15199368116" className="bg-brand-rose text-brand-dark font-oswald font-bold px-12 py-4 text-xl uppercase tracking-widest hover:bg-brand-cream transition-colors">
          📞 (519) 936-8116
        </a>
        <p className="font-inter text-brand-cream/50 mt-4 text-sm">482 Hamilton Rd · Old East Village · London, ON</p>
      </section>
    </main>
  )
}
