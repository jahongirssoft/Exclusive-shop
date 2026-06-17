import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import HeadsetMicOutlinedIcon from '@mui/icons-material/HeadsetMicOutlined'
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined'

const features = [
  {
    icon: LocalShippingOutlinedIcon,
    title: 'FREE AND FAST DELIVERY',
    subtitle: 'Free delivery for all orders over $140',
  },
  {
    icon: HeadsetMicOutlinedIcon,
    title: '24/7 CUSTOMER SERVICE',
    subtitle: 'Friendly 24/7 customer support',
  },
  {
    icon: VerifiedUserOutlinedIcon,
    title: 'MONEY BACK GUARANTEE',
    subtitle: 'We return money within 30 days',
  },
]

export default function Features() {
  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, subtitle }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-[88px] w-[88px] items-center justify-center rounded-full border-8 border-light bg-gray-300">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-dark text-white">
                <Icon fontSize="large" />
              </div>
            </div>
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            <p className="text-sm text-muted">{subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
