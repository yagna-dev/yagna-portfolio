const marqueeItems = [
  'Software Development',
  'Data Structures & Algorithms',
  'React & Modern Web',
  'AI Exploration',
  'Cloud Foundations',
  'Problem Solving',
  'Pragati Engineering College',
];

export function MarqueeStrip() {
  const repeated = [...marqueeItems, ...marqueeItems];
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[#243653] bg-[#0B1426] py-4 text-[#F8F5E9]"
    >
      <div className="marquee-track items-center gap-10 pr-10">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="font-display inline-flex items-center gap-10 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase text-[#F8F5E9]/88 whitespace-nowrap"
          >
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#F8F5E9]/40" />
          </span>
        ))}
      </div>
    </div>
  );
}
