import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../store/hooks.js'

export default function Account() {
  const navigate = useNavigate()
  const { currentUser, isAuthenticated, updateProfile } = useAuth()

  const [formData, setFormData] = useState(() => ({
    firstName: currentUser?.firstName || '',
    lastName: currentUser?.lastName || '',
    email: currentUser?.email || '',
    address: currentUser?.address || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  }))

  // Redirect if not logged in
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, navigate])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.newPassword || formData.confirmPassword) {
      if (formData.newPassword !== formData.confirmPassword) {
        alert("New passwords do not match!")
        return
      }
      if (formData.currentPassword !== currentUser.password) {
        alert("Incorrect current password!")
        return
      }
    }

    const updatedData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      name: `${formData.firstName} ${formData.lastName}`.trim(),
      address: formData.address,
    }

    if (formData.newPassword) {
      updatedData.password = formData.newPassword
    }

    updateProfile(updatedData)
    
    // Reset password fields
    setFormData((prev) => ({
      ...prev,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    }))
  }

  if (!currentUser) return null

  return (
    <section className="mx-auto max-w-[1170px] px-4 py-8">
      {/* Breadcrumbs and Welcome message */}
      <div className="mb-16 flex flex-wrap items-center justify-between gap-4 text-sm">
        <div>
          <Link to="/" className="text-muted hover:text-dark">Home</Link>
          <span className="mx-2 text-muted">/</span>
          <span className="text-dark font-medium">My Account</span>
        </div>
        <p className="text-dark">
          Welcome! <span className="font-semibold text-primary">{currentUser.name}</span>
        </p>
      </div>

      <div className="flex flex-col gap-10 md:flex-row md:items-start">
        {/* Left: Sidebar Navigation */}
        <div className="w-full shrink-0 md:w-[240px]">
          <div className="mb-6">
            <h2 className="mb-3 text-base font-semibold text-dark">Manage My Account</h2>
            <ul className="space-y-2 pl-6 text-sm">
              <li>
                <button type="button" className="font-medium text-primary">
                  My Profile
                </button>
              </li>
              <li>
                <button type="button" className="text-muted hover:text-primary transition-colors">
                  Address Book
                </button>
              </li>
              <li>
                <button type="button" className="text-muted hover:text-primary transition-colors">
                  My Payment Options
                </button>
              </li>
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="mb-3 text-base font-semibold text-dark">My Orders</h2>
            <ul className="space-y-2 pl-6 text-sm">
              <li>
                <button type="button" className="text-muted hover:text-primary transition-colors">
                  My Returns
                </button>
              </li>
              <li>
                <button type="button" className="text-muted hover:text-primary transition-colors">
                  My Cancellations
                </button>
              </li>
            </ul>
          </div>

          <div>
            <Link to="/wishlist" className="text-base font-semibold text-dark hover:text-primary transition-colors">
              My Wishlist
            </Link>
          </div>
        </div>

        {/* Right: Profile Edit Form */}
        <div className="flex-1 rounded border border-stroke p-8 shadow-sm">
          <h2 className="mb-8 text-xl font-semibold text-primary">Edit Your Profile</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Row 1: Name */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className="mb-2 block text-sm text-dark font-medium">
                  First Name
                </label>
                <input
                  required
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full rounded bg-light px-4 py-3 text-sm outline-none focus:bg-white border border-transparent focus:border-stroke transition-all"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="mb-2 block text-sm text-dark font-medium">
                  Last Name
                </label>
                <input
                  required
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full rounded bg-light px-4 py-3 text-sm outline-none focus:bg-white border border-transparent focus:border-stroke transition-all"
                />
              </div>
            </div>

            {/* Row 2: Contact Details */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-dark font-medium">
                  Email
                </label>
                <input
                  required
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full rounded bg-light px-4 py-3 text-sm outline-none focus:bg-white border border-transparent focus:border-stroke transition-all"
                />
              </div>
              <div>
                <label htmlFor="address" className="mb-2 block text-sm text-dark font-medium">
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full rounded bg-light px-4 py-3 text-sm outline-none focus:bg-white border border-transparent focus:border-stroke transition-all"
                />
              </div>
            </div>

            {/* Row 3: Password Changes */}
            <div className="space-y-4 pt-4">
              <h3 className="text-sm font-semibold text-dark">Password Changes</h3>

              <div className="space-y-4">
                <input
                  type="password"
                  name="currentPassword"
                  placeholder="Current Password"
                  value={formData.currentPassword}
                  onChange={handleInputChange}
                  className="w-full rounded bg-light px-4 py-3 text-sm outline-none focus:bg-white border border-transparent focus:border-stroke transition-all"
                />
                <input
                  type="password"
                  name="newPassword"
                  placeholder="New Password"
                  value={formData.newPassword}
                  onChange={handleInputChange}
                  className="w-full rounded bg-light px-4 py-3 text-sm outline-none focus:bg-white border border-transparent focus:border-stroke transition-all"
                />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm New Password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full rounded bg-light px-4 py-3 text-sm outline-none focus:bg-white border border-transparent focus:border-stroke transition-all"
                />
              </div>
            </div>

            {/* Submit actions */}
            <div className="flex justify-end gap-6 pt-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-sm font-medium text-dark hover:text-primary transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded bg-primary px-12 py-4 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
