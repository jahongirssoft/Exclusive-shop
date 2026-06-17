import ArrowBackIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIcon from '@mui/icons-material/ArrowForwardIos'

export default function SectionHeading({
  label,
  title,
  onPrev,
  onNext,
  action,
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-10">
      <div>
        <div className="flex items-center gap-4 mb-4">
          <span className="block h-10 w-5 rounded bg-primary" />
          <span className="text-primary font-semibold">{label}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-semibold text-dark">
          {title}
        </h2>
      </div>

      {(onPrev || onNext) && (
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-light text-dark hover:bg-primary hover:text-white transition-colors"
          >
            <ArrowBackIcon fontSize="small" />
          </button>
          <button
            type="button"
            onClick={onNext}
            aria-label="Next"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-light text-dark hover:bg-primary hover:text-white transition-colors"
          >
            <ArrowForwardIcon fontSize="small" />
          </button>
        </div>
      )}

      {action}
    </div>
  )
}
