import { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import Badge from '@mui/material/Badge'
import SearchIcon from '@mui/icons-material/Search'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined'
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined'
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined'
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined'
import { useCart, useWishlist, useAuth } from '../../store/hooks.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/contact', label: 'Contact' },
  { to: '/about', label: 'About' },
  { to: '/signup', label: 'Sign Up' },
]

export default function Navbar() {
  const { totalCount: cartCount } = useCart()
  const { totalCount: wishlistCount } = useWishlist()
  const { isAuthenticated, logout } = useAuth()
  const [anchorEl, setAnchorEl] = useState(null)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const navLinks = isAuthenticated
    ? links.filter((link) => link.to !== '/signup')
    : links


  const handleSearch = (e) => {
    e.preventDefault()
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : '/products')
  }

  return (
    <header className="border-b border-stroke">
      <div className="mx-auto flex max-w-[1170px] flex-wrap items-center justify-between gap-4 px-4 py-6">
        <Link to="/" className="text-2xl font-bold text-dark">
          Exclusive
        </Link>

        <nav className="order-3 flex w-full gap-6 text-sm sm:order-2 sm:w-auto sm:gap-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'border-b border-dark pb-1 text-dark'
                  : 'text-dark hover:border-b hover:border-dark pb-1'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="order-2 flex items-center gap-4 sm:order-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What are you looking for?"
              className="w-[160px] rounded-md bg-light py-2 pl-4 pr-9 text-sm outline-none sm:w-[220px]"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-dark"
            >
              <SearchIcon fontSize="small" />
            </button>
          </form>

          <Link to="/wishlist" aria-label="Wishlist" className="text-dark">
            <Badge badgeContent={wishlistCount} color="primary">
              <FavoriteBorderIcon />
            </Badge>
          </Link>
          <Link to="/cart" aria-label="Cart" className="text-dark">
            <Badge badgeContent={cartCount} color="primary">
              <ShoppingCartOutlinedIcon />
            </Badge>
          </Link>

          {isAuthenticated && (
            <>
              <button
                type="button"
                aria-label="Account menu"
                onClick={(e) => setAnchorEl(e.currentTarget)}
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  Boolean(anchorEl) ? 'bg-primary text-white' : 'text-dark hover:text-primary'
                }`}
              >
                <AccountCircleOutlinedIcon />
              </button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                slotProps={{
                  paper: {
                    style: {
                      backgroundColor: 'rgba(0, 0, 0, 0.95)',
                      backdropFilter: 'blur(8px)',
                      color: '#ffffff',
                      borderRadius: '4px',
                      padding: '4px 0',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      minWidth: '220px',
                    },
                  },
                }}
              >
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null)
                    navigate('/account')
                  }}
                  className="hover:bg-white/10 flex gap-3 items-center py-2.5 px-4 text-white"
                >
                  <AccountCircleOutlinedIcon fontSize="small" />
                  <span className="text-sm font-medium">Manage My Account</span>
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null)
                    alert('My Orders coming soon!')
                  }}
                  className="hover:bg-white/10 flex gap-3 items-center py-2.5 px-4 text-white"
                >
                  <LocalMallOutlinedIcon fontSize="small" />
                  <span className="text-sm font-medium">My Orders</span>
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null)
                    alert('My Cancellations coming soon!')
                  }}
                  className="hover:bg-white/10 flex gap-3 items-center py-2.5 px-4 text-white"
                >
                  <CancelOutlinedIcon fontSize="small" />
                  <span className="text-sm font-medium">My Cancellations</span>
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null)
                    alert('My Reviews coming soon!')
                  }}
                  className="hover:bg-white/10 flex gap-3 items-center py-2.5 px-4 text-white"
                >
                  <StarBorderOutlinedIcon fontSize="small" />
                  <span className="text-sm font-medium">My Reviews</span>
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null)
                    logout()
                    navigate('/')
                  }}
                  className="hover:bg-white/10 flex gap-3 items-center py-2.5 px-4 text-white"
                >
                  <LogoutOutlinedIcon fontSize="small" />
                  <span className="text-sm font-medium">Logout</span>
                </MenuItem>
              </Menu>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
