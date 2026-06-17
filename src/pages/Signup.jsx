import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import GoogleIcon from '@mui/icons-material/Google'
import { useAuth } from '../store/hooks.js'

export default function Signup() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    emailOrPhone: '',
    password: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const success = signup(formData.name, formData.emailOrPhone, formData.password)
    if (success) {
      navigate('/')
    }
  }

  return (
    <section className="mx-auto max-w-[1305px] py-16 pr-4 pl-0">
      <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-20">
        {/* Left Side: Illustration Banner */}
        <div className="hidden h-[700px] flex-1 overflow-hidden rounded-r-lg bg-[#a0c2cb] lg:block">
          <img
            src="https://placehold.co/800x700/a0c2cb/000000?text=Exclusive+Shopping"
            alt="Sign up illustration"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Right Side: Form */}
        <div className="w-full max-w-[400px] px-4 lg:w-[400px] lg:px-0">
          <h1 className="mb-3 text-3xl font-semibold text-dark tracking-wide">
            Create an account
          </h1>
          <p className="mb-10 text-sm text-dark font-medium">Enter your details below</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              required
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full border-b border-stroke py-3 outline-none focus:border-primary text-sm transition-colors"
            />
            <input
              required
              type="text"
              name="emailOrPhone"
              value={formData.emailOrPhone}
              onChange={handleChange}
              placeholder="Email or Phone Number"
              className="w-full border-b border-stroke py-3 outline-none focus:border-primary text-sm transition-colors"
            />
            <input
              required
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full border-b border-stroke py-3 outline-none focus:border-primary text-sm transition-colors"
            />

            <button
              type="submit"
              className="w-full rounded bg-primary py-4 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
            >
              Create Account
            </button>

            <button
              type="button"
              onClick={() => {
                const success = signup('Google User', 'google.user@gmail.com', 'google123')
                if (success) navigate('/')
              }}
              className="flex w-full items-center justify-center gap-4 rounded border border-stroke py-4 text-sm font-medium text-dark hover:bg-light transition-colors"
            >
              <GoogleIcon fontSize="small" />
              Sign up with Google
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-muted">
            Already have account?{' '}
            <Link to="/login" className="font-medium text-dark border-b border-stroke hover:text-primary hover:border-primary pb-0.5 ml-2">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
