export default function Marquee({
  items = [],
  reverse = false,
  dark = false,
  className = '',
}) {
  const repeated = [...items, ...items];

  return (
    <div
      className={`marquee-container relative w-full overflow-hidden select-none ${
        dark
          ? 'bg-[#111111] text-[#FAF8F5] border-y border-white/10'
          : 'bg-[#EDE8E0] text-[#111111] border-y border-[#DCD6CC]'
      } ${className}`}
    >
      <div className={reverse ? 'animate-marquee-right' : 'animate-marquee-left'}>
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center shrink-0 py-4 sm:py-5 px-4 sm:px-6"
          >
            <span className="font-display text-lg sm:text-2xl md:text-3xl font-bold tracking-tight uppercase whitespace-nowrap">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="ml-8 sm:ml-12 w-2.5 h-2.5 rounded-full bg-[#C49E4E] inline-block shrink-0"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
