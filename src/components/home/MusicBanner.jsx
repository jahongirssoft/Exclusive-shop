import Countdown from '../ui/Countdown.jsx'

const SIX_DAYS_MS = 6 * 24 * 60 * 60 * 1000

export default function MusicBanner() {
  return (
    <section className="mx-auto max-w-[1170px] px-4 py-16">
      <div className="flex flex-col items-center gap-10 overflow-hidden rounded-lg bg-dark px-8 py-12 text-white sm:flex-row sm:justify-between sm:px-16 sm:py-24">
        <div className="text-center sm:text-left">
          <p className="mb-4 font-semibold text-info">Categories</p>
          <h2 className="mb-8 max-w-md text-3xl font-semibold leading-tight sm:text-5xl">
            Enhance Your Music Experience
          </h2>

          <div className="mb-10 flex justify-center sm:justify-start">
            <Countdown durationMs={SIX_DAYS_MS} variant="dark" />
          </div>

          <button
            type="button"
            className="rounded bg-primary px-10 py-4 text-sm font-medium text-white hover:bg-primary-dark transition-colors"
          >
            Buy Now!
          </button>
        </div>

        <img
          src="https://placehold.co/300x300/1a1a1a/ffffff?text=Speaker"
          alt="JBL speaker"
          className="h-[200px] w-[200px] object-contain sm:h-[300px] sm:w-[300px]"
        />
      </div>
    </section>
  )
}
