export default function CategoryFilterBar({
  options = [],
  value,
  onChange,
  label = "Filter content",
  className = "",
  wrap = false,
}) {
  if (options.length === 0) return null;

  return (
    <div
      role="group"
      aria-label={label}
      className={`flex max-w-full items-center gap-2 ${
        wrap
          ? "flex-wrap"
          : "overflow-x-auto overscroll-x-contain scroll-smooth gf-no-scrollbar"
      } ${className}`}
    >
      {options.map((option) => {
        const isSelected = value === option;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option)}
            className={`shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808] ${
              isSelected
                ? "border-[#ED1C24] bg-[#ED1C24] text-white"
                : "border-white/12 bg-[#111111] text-[#A3A3A3] hover:border-white/25 hover:text-white"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
