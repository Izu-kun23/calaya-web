const strip = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// Each digit is a strip of 0-9 ending on its own value. The strip rests on the
// final digit, and SmoothExperience rolls it from zero when it enters the screen.
export default function RollingNumber({ value, suffix = '' }) {
  return (
    <span className="inline-flex tabular-nums leading-none">
      <span className="sr-only">{value}{suffix}</span>
      {String(value).split('').map((digit, index) => (
        <span key={index} aria-hidden="true" className="block h-[1em] overflow-hidden">
          <span data-roll-digit className="block" style={{ transform: `translateY(${-100 * strip.length / (strip.length + 1)}%)` }}>
            {[...strip, digit].map((number, position) => <span key={position} className="block h-[1em]">{number}</span>)}
          </span>
        </span>
      ))}
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
