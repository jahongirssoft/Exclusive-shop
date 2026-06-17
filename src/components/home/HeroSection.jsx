import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import AppleIcon from '@mui/icons-material/Apple'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

const categories = [
  { label: "Woman's Fashion", hasSub: true },
  { label: "Men's Fashion", hasSub: true },
  { label: 'Electronics' },
  { label: 'Home & Lifestyle' },
  { label: 'Medicine' },
  { label: 'Sports & Outdoor' },
  { label: "Baby's & Toys" },
  { label: 'Groceries & Pets' },
  { label: 'Health & Beauty' },
]

const slides = [
  {
    brand: 'iPhone 14 Series',
    title: 'Up to 10% off Voucher',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=500&auto=format&fit=crop',
  },
  {
    brand: 'Samsung Galaxy',
    title: 'Save Big On Galaxy S23',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=500&auto=format&fit=crop',
  },
  {
    brand: 'Sony Audio',
    title: 'Up to 30% off Headphones',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=500&auto=format&fit=crop',
  },
]

const SLIDE_INTERVAL = 5000

export default function HeroSection() {
  const [active, setActive] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, SLIDE_INTERVAL)
    return () => clearInterval(id)
  }, [])

  const slide = slides[active]

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        <nav className="hidden w-[250px] shrink-0 border-r border-stroke pr-6 lg:block">
          <ul className="space-y-4 py-2 text-sm text-dark">
            {categories.map((cat) => (
              <li
                key={cat.label}
                onClick={() => navigate(`/products?category=${encodeURIComponent(cat.label)}`)}
                className="flex items-center justify-between cursor-pointer hover:text-primary"
              >
                <span>{cat.label}</span>
                {cat.hasSub && <ChevronRightIcon fontSize="small" />}
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative flex-1 overflow-hidden rounded-lg bg-dark text-white">
          <div className="flex flex-col items-center gap-6 px-8 py-10 sm:flex-row sm:justify-between">
            <div className="text-center sm:text-left">
              <div className="mb-6 flex items-center justify-center gap-4 sm:justify-start">
                <AppleIcon />
                <span className="text-sm sm:text-base">{slide.brand}</span>
              </div>
              <h1 className="mb-6 text-3xl font-semibold leading-tight sm:text-5xl">
                {slide.title}
              </h1>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 border-b border-white pb-1 text-sm font-medium"
              >
                Shop Now
                <ArrowForwardIcon fontSize="small" />
              </Link>
            </div>

            <img
              src={slide.image}
              alt={slide.title}
              className="h-[200px] w-[200px] object-contain sm:h-[300px] sm:w-[300px]"
            />
          </div>

          <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2 w-2 rounded-full transition-colors ${
                  active === i ? 'bg-primary' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
