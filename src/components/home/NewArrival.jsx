import { Link } from 'react-router-dom'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import SectionHeading from '../ui/SectionHeading.jsx'

const items = [
  {
    title: 'PlayStation 5',
    subtitle: 'Black and White version of the PS5 coming out on sale.',
    image: 'https://placehold.co/600x600/0d0d0d/ffffff?text=PlayStation+5',
    className: 'sm:col-span-2 lg:col-span-2 lg:row-span-2',
  },
  {
    title: "Women's Collections",
    subtitle: 'Featured woman collections that give you another vibe.',
    image: 'https://placehold.co/600x300/1a1a1a/ffffff?text=Women%27s+Collection',
    className: 'sm:col-span-2 lg:col-span-2 lg:row-span-1',
  },
  {
    title: 'Speakers',
    subtitle: 'Amazon wireless speakers',
    image: 'https://placehold.co/300x300/151515/ffffff?text=Speakers',
    className: 'lg:col-span-1 lg:row-span-1',
  },
  {
    title: 'Perfume',
    subtitle: 'GUCCI INTENSE OUD EDP',
    image: 'https://placehold.co/300x300/202020/ffffff?text=Perfume',
    className: 'lg:col-span-1 lg:row-span-1',
  },
]

export default function NewArrival() {
  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      <SectionHeading label="Featured" title="New Arrival" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:h-[600px] lg:grid-cols-4 lg:grid-rows-2">
        {items.map((item) => (
          <div
            key={item.title}
            className={`relative flex items-end overflow-hidden rounded-lg bg-dark text-white ${item.className}`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <div className="relative z-10 p-8">
              <h3 className="mb-2 text-xl font-semibold sm:text-2xl">
                {item.title}
              </h3>
              <p className="mb-4 max-w-xs text-sm text-gray-300">
                {item.subtitle}
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 border-b border-white pb-1 text-sm font-medium"
              >
                Shop Now
                <ArrowForwardIcon fontSize="small" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
