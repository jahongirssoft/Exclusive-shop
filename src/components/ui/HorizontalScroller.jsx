import { forwardRef, useImperativeHandle, useRef } from 'react'

const HorizontalScroller = forwardRef(function HorizontalScroller(
  { children, className = '' },
  ref,
) {
  const containerRef = useRef(null)

  useImperativeHandle(ref, () => ({
    scroll: (dir) => {
      const el = containerRef.current
      if (!el) return
      el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
    },
  }))

  return (
    <div
      ref={containerRef}
      className={`scrollbar-hide flex gap-5 overflow-x-auto scroll-smooth ${className}`}
    >
      {children}
    </div>
  )
})

export default HorizontalScroller
