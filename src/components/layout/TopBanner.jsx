import { useState } from 'react'
import { Link } from 'react-router-dom'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import CloseIcon from '@mui/icons-material/Close'

const languages = ['English', "O'zbekcha", 'Русский']

export default function TopBanner() {
  const [visible, setVisible] = useState(true)
  const [language, setLanguage] = useState(languages[0])
  const [anchorEl, setAnchorEl] = useState(null)

  if (!visible) return null

  return (
    <div className="relative bg-dark text-center text-sm text-white">
      <div className="mx-auto flex max-w-[1170px] items-center justify-center gap-2 px-4 py-3">
        <p>
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{' '}
          <Link to="/" className="font-semibold underline">
            ShopNow
          </Link>
        </p>

        <button
          type="button"
          onClick={(e) => setAnchorEl(e.currentTarget)}
          className="hidden items-center gap-1 text-sm sm:flex"
          aria-label="Select language"
        >
          {language}
          <KeyboardArrowDownIcon fontSize="small" />
        </button>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          {languages.map((lang) => (
            <MenuItem
              key={lang}
              selected={lang === language}
              onClick={() => {
                setLanguage(lang)
                setAnchorEl(null)
              }}
            >
              {lang}
            </MenuItem>
          ))}
        </Menu>
      </div>

      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Close banner"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white"
      >
        <CloseIcon fontSize="small" />
      </button>
    </div>
  )
}
