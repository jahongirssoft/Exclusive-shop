import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined'
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined'
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import Features from '../components/home/Features.jsx'

const stats = [
  {
    icon: StorefrontOutlinedIcon,
    value: '10.5k',
    label: 'Sellers active our site',
  },
  {
    icon: AttachMoneyIcon,
    value: '33k',
    label: 'Monthly Product Sale',
    active: true, // Default active highlight styling matching Figma
  },
  {
    icon: LocalMallOutlinedIcon,
    value: '45.5k',
    label: 'Customer active in our site',
  },
  {
    icon: MonetizationOnOutlinedIcon,
    value: '25k',
    label: 'Anual gross sale in our site',
  },
]

const team = [
  {
    name: 'Tom Cruise',
    role: 'Founder & Chairman',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Emma Watson',
    role: 'Managing Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Will Smith',
    role: 'Product Designer',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop',
  },
]

export default function About() {
  const teamRef = useRef(null)
  const [activeDot, setActiveDot] = useState(0)

  const scrollToMember = (index) => {
    setActiveDot(index)
    const container = teamRef.current
    if (!container) return
    const cards = container.querySelectorAll('.team-card')
    if (cards[index]) {
      cards[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }

  const handleScroll = () => {
    const container = teamRef.current
    if (!container) return
    const scrollLeft = container.scrollLeft
    const width = container.clientWidth
    const index = Math.round(scrollLeft / width)
    setActiveDot(index)
  }

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-8">
      {/* Breadcrumbs */}
      <div className="mb-10 text-sm">
        <Link to="/" className="text-muted hover:text-dark">Home</Link>
        <span className="mx-2 text-muted">/</span>
        <span className="text-dark font-medium">About</span>
      </div>

      {/* Our Story */}
      <div className="mb-24 flex flex-col items-center gap-12 lg:flex-row">
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-semibold tracking-wider text-dark sm:text-5xl">
            Our Story
          </h1>
          <p className="text-base leading-relaxed text-dark">
            Launched in 2015, Exclusive is South Asia’s premier online shopping marketplace with an active presence in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sellers and 300 brands and serves 3 millions customers across the region.
          </p>
          <p className="text-base leading-relaxed text-dark">
            Exclusive has more than 1 Million products to offer, growing at a very fast rate. Exclusive offers a diverse assortment in categories ranging from consumer electronics to household goods, beauty, fashion, sports equipment, and groceries.
          </p>
        </div>
        <div className="flex-1 w-full overflow-hidden rounded-lg">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&auto=format&fit=crop"
            alt="Our Story banner"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="mb-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, label, active }) => (
          <div
            key={label}
            className={`group flex flex-col items-center rounded border border-stroke p-8 text-center transition-all duration-300 ${
              active
                ? 'bg-primary border-primary text-white shadow-md'
                : 'bg-white text-dark hover:bg-primary hover:border-primary hover:text-white hover:shadow-md'
            }`}
          >
            <div
              className={`mb-6 flex h-20 w-20 items-center justify-center rounded-full border-8 transition-colors ${
                active
                  ? 'border-white/20 bg-white text-dark'
                  : 'border-light bg-dark text-white group-hover:border-white/20 group-hover:bg-white group-hover:text-dark'
              }`}
            >
              <Icon fontSize="large" />
            </div>
            <h2 className="mb-2 text-3xl font-bold tracking-wider">{value}</h2>
            <p className="text-sm">{label}</p>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <div className="mb-24">
        <h2 className="mb-12 text-center text-3xl font-semibold tracking-wide text-dark">
          Meet Our Team
        </h2>
        <div
          ref={teamRef}
          onScroll={handleScroll}
          className="scrollbar-hide flex gap-8 overflow-x-auto scroll-smooth pb-4 snap-x snap-mandatory"
        >
          {team.map(({ name, role, image }) => (
            <div
              key={name}
              className="team-card flex w-full shrink-0 flex-col bg-white snap-center sm:w-[calc(50%-16px)] lg:w-[calc(33.33%-22px)]"
            >
              <div className="mb-6 h-[400px] w-full overflow-hidden rounded bg-light flex items-end justify-center">
                <img
                  src={image}
                  alt={name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <h3 className="text-2xl font-semibold text-dark">{name}</h3>
              <p className="mb-3 text-sm text-muted">{role}</p>
              <div className="flex gap-4 text-dark">
                <a href="#" aria-label="Twitter" className="hover:text-primary">
                  <TwitterIcon fontSize="small" />
                </a>
                <a href="#" aria-label="Instagram" className="hover:text-primary">
                  <InstagramIcon fontSize="small" />
                </a>
                <a href="#" aria-label="LinkedIn" className="hover:text-primary">
                  <LinkedInIcon fontSize="small" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex justify-center gap-2 lg:hidden">
          {team.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to team member ${i + 1}`}
              onClick={() => scrollToMember(i)}
              className={`h-3 w-3 rounded-full transition-colors ${
                activeDot === i ? 'bg-primary' : 'bg-muted/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Features */}
      <Features />
    </section>
  )
}
