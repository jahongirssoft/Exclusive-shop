import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone'
import ComputerIcon from '@mui/icons-material/Computer'
import WatchIcon from '@mui/icons-material/Watch'
import CameraAltIcon from '@mui/icons-material/CameraAlt'
import HeadphonesIcon from '@mui/icons-material/Headphones'
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'
import TabletMacIcon from '@mui/icons-material/TabletMac'
import PrintIcon from '@mui/icons-material/Print'
import HomeIcon from '@mui/icons-material/Home'
import CableIcon from '@mui/icons-material/Cable'
import SectionHeading from '../ui/SectionHeading.jsx'
import HorizontalScroller from '../ui/HorizontalScroller.jsx'

const categories = [
  { label: 'Phones', icon: PhoneIphoneIcon },
  { label: 'Computers', icon: ComputerIcon },
  { label: 'SmartWatch', icon: WatchIcon },
  { label: 'Camera', icon: CameraAltIcon },
  { label: 'HeadPhones', icon: HeadphonesIcon },
  { label: 'Gaming', icon: SportsEsportsIcon },
  { label: 'Tablet', icon: TabletMacIcon },
  { label: 'Smart Home', icon: HomeIcon },
  { label: 'Printer', icon: PrintIcon },
  { label: 'Accessories', icon: CableIcon },
]

export default function Categories() {
  const [active, setActive] = useState('Camera')
  const scrollerRef = useRef(null)
  const navigate = useNavigate()

  const handleSelect = (label) => {
    setActive(label)
    navigate(`/products?category=${encodeURIComponent(label)}`)
  }

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      <SectionHeading
        label="Categories"
        title="Browse By Category"
        onPrev={() => scrollerRef.current?.scroll(-1)}
        onNext={() => scrollerRef.current?.scroll(1)}
      />

      <HorizontalScroller ref={scrollerRef}>
        {categories.map(({ label, icon: Icon }) => {
          const isActive = label === active
          return (
            <button
              key={label}
              type="button"
              onClick={() => handleSelect(label)}
              className={`flex h-[145px] w-[140px] shrink-0 flex-col items-center justify-center gap-3 rounded border transition-colors ${
                isActive
                  ? 'border-primary bg-primary text-white'
                  : 'border-stroke text-dark hover:border-primary hover:bg-primary hover:text-white'
              }`}
            >
              <Icon fontSize="large" />
              <span className="text-sm">{label}</span>
            </button>
          )
        })}
      </HorizontalScroller>

      <hr className="mt-16 border-stroke" />
    </section>
  )
}
