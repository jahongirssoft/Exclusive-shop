import { useState } from 'react'
import { Link } from 'react-router-dom'
import PhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined'
import MailOutlinedIcon from '@mui/icons-material/MailOutlined'
import { useNotify } from '../context/NotificationContext.jsx'

export default function Contact() {
  const notify = useNotify()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    notify?.('Message sent successfully!')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-8">
      {/* Breadcrumbs */}
      <div className="mb-10 text-sm">
        <Link to="/" className="text-muted hover:text-dark">Home</Link>
        <span className="mx-2 text-muted">/</span>
        <span className="text-dark font-medium">Contact</span>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Left Side: Contact Info */}
        <div className="w-full shrink-0 rounded border border-stroke p-8 shadow-sm lg:w-[340px]">
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                <PhoneOutlinedIcon />
              </div>
              <span className="font-semibold text-dark">Call To Us</span>
            </div>
            <p className="mb-2 text-sm text-dark">We are available 24/7, 7 days a week.</p>
            <p className="text-sm font-medium text-dark">Phone: +88015-88888-9999</p>
          </div>

          <hr className="mb-8 border-stroke" />

          <div>
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                <MailOutlinedIcon />
              </div>
              <span className="font-semibold text-dark">Write To Us</span>
            </div>
            <p className="mb-3 text-sm text-dark">Fill out our form and we will contact you within 24 hours.</p>
            <p className="mb-2 text-sm text-dark">Emails: customer@exclusive.com</p>
            <p className="text-sm text-dark">Emails: support@exclusive.com</p>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="flex-1 rounded border border-stroke p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name *"
                className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email *"
                className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your Phone *"
                className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary transition-colors"
              />
            </div>

            <textarea
              required
              rows="6"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message *"
              className="w-full rounded bg-light px-4 py-3 text-sm outline-none border border-transparent focus:border-primary resize-none transition-colors"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="rounded bg-primary px-12 py-4 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
