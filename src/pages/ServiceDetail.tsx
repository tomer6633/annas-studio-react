import { useParams, Link } from 'react-router-dom'
import { business } from '../data/BusinessData'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = business.services.find(s => s.id === id)
  if (!service) return <div className="pt-24 text-center text-brand-cream">Service not found. <Link to="/" className="text-brand-rose">Go home</Link></div>

  return (
    <main className="pb-20 md:pb-0 pt-20">
      <div className="relative h-64 overflow-hidden">
        <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="font-oswald text-5xl text-brand-cream uppercase tracking-wider">{service.name}</h1>
        </div>
      </div>
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="mb-6">
          <span className="font-inter text-brand-rose text-2xl font-semibold">{service.price}</span>
        </div>
        <p className="font-inter text-brand-cream/80 text-lg leading-relaxed mb-8">{service.description}</p>
        <div className="bg-brand-mid/30 border border-brand-rose/20 p-6 mb-8">
          <h3 className="font-oswald text-xl text-brand-rose uppercase mb-4">What's Included</h3>
          <ul className="space-y-2">
            {service.included.map(item => (
              <li key={item} className="font-inter text-brand-cream/80 flex items-center gap-2">
                <span className="text-brand-rose">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>
        <a href="tel:+15199368116"
          className="block w-full text-center bg-brand-rose text-brand-dark font-oswald font-bold py-4 text-xl uppercase tracking-widest hover:bg-brand-cream transition-colors mb-4">
          📞 Book This Service
        </a>
        <Link to="/" className="block text-center font-inter text-brand-cream/60 hover:text-brand-rose transition-colors text-sm">
          ← Back to All Services
        </Link>
      </div>
    </main>
  )
}
