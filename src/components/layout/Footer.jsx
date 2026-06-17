import { Link } from 'react-router-dom'
import SendIcon from '@mui/icons-material/Send'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'
import LinkedInIcon from '@mui/icons-material/LinkedIn'

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="mx-auto grid max-w-[1170px] grid-cols-1 gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <h3 className="mb-5 text-lg font-semibold">Exclusive</h3>
          <p className="mb-4">Subscribe</p>
          <p className="mb-4 text-sm text-gray-300">
            Get 10% off your first order
          </p>
          <form className="relative w-full max-w-[220px]">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded border border-white/40 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-gray-300"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <SendIcon fontSize="small" />
            </button>
          </form>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Support</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</li>
            <li>exclusive@gmail.com</li>
            <li>+88015-88888-9999</li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Account</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>
              <Link to="/account">My Account</Link>
            </li>
            <li>
              <Link to="/login">Login / Register</Link>
            </li>
            <li>
              <Link to="/cart">Cart</Link>
            </li>
            <li>
              <Link to="/wishlist">Wishlist</Link>
            </li>
            <li>
              <Link to="/">Shop</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Quick Link</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms">Terms Of Use</Link>
            </li>
            <li>
              <Link to="/faq">FAQ</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold">Download App</h3>
          <p className="mb-3 text-xs text-gray-300">
            Save $3 with App New User Only
          </p>
          <div className="mb-4 flex gap-3">
            <img
              src="https://placehold.co/80x80/ffffff/000000?text=QR"
              alt="QR code"
              className="h-20 w-20 rounded"
            />
            <div className="flex flex-col gap-2">
              <img
                src="https://placehold.co/110x35/ffffff/000000?text=Google+Play"
                alt="Get it on Google Play"
                className="h-9 w-[110px] rounded"
              />
              <img
                src="https://placehold.co/110x35/ffffff/000000?text=App+Store"
                alt="Download on the App Store"
                className="h-9 w-[110px] rounded"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="#" aria-label="Twitter">
              <TwitterIcon />
            </a>
            <a href="#" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="#" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
        © Copyright Rimel {new Date().getFullYear()}. All right reserved
      </div>
    </footer>
  )
}
