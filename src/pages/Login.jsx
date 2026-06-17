import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../store/hooks.js'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    emailOrPhone: '',
    password: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const success = login(formData.emailOrPhone, formData.password)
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
            alt="Login illustration"
            className="h-full w-full object-contain"
          />
        </div>

        {/* Right Side: Form */}
        <div className="w-full max-w-[400px] px-4 lg:w-[400px] lg:px-0">
          <h1 className="mb-3 text-3xl font-semibold text-dark tracking-wide">
            Log in to Exclusive
          </h1>
          <p className="mb-10 text-sm text-dark font-medium">Enter your details below</p>

          <form onSubmit={handleSubmit} className="space-y-6">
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

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                className="rounded bg-primary px-10 py-4 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
              >
                Log In
              </button>

              <button
                type="button"
                onClick={() => {
                  alert('Verification code sent to your email/phone!')
                }}
                className="text-sm font-medium text-primary hover:underline"
              >
                Forget Password?
              </button>
            </div>
          </form>

          {/* Test credentials info */}
          <div className="mt-6 rounded bg-light p-4 text-xs text-muted">
            <p className="font-semibold text-dark mb-1">Demo login credentials:</p>
            <p>Email: <span className="font-mono text-dark select-all">user@gmail.com</span></p>
            <p>Password: <span className="font-mono text-dark select-all">user123</span></p>
            <p className="mt-1 font-semibold text-primary">Or sign up with any details first!</p>
          </div>

          <p className="mt-8 text-center text-sm text-muted">
            Don't have an account?{' '}
            <Link to="/signup" className="font-medium text-dark border-b border-stroke hover:text-primary hover:border-primary pb-0.5 ml-2">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
