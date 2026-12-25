import { Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';

const categoryIcons: Record<string, typeof Code2> = {
  languages: Code2,
  web: Globe,
  database: Database,
  'core-cs': Cpu,
  tools: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-[#0B1426] text-[#F8F5E9] py-24 sm:py-32"
    >
      {/* Seamless sweeping artwork fading from the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-3/4 artwork-bg opacity-[0.13] mix-blend-screen [mask-image:linear-gradient(to_left,black_10%,transparent_95%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#243653] pb-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#94A3B8]">
              02 · Capabilities
            </p>
            <h2
              id="skills-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.03em] text-[#FFFFFF] text-balance"
            >
              <span className="font-bold">My Technical</span>{' '}
              <span className="font-normal text-[#CBD5E1]">Arsenal.</span>
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-[1.7] text-[#CBD5E1]">
            An honest overview of languages, frameworks and fundamentals I actively use and study—without inflated ratings or percentages.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const spanClass =
              idx === 0
                ? 'lg:col-span-4'
                : idx === 1
                  ? 'lg:col-span-4'
                  : idx === 2
                    ? 'lg:col-span-4'
                    : idx === 3
                      ? 'lg:col-span-6'
                      : 'lg:col-span-6';
            const indexLabel = String(idx + 1).padStart(2, '0');

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between rounded-2xl border border-[#243653] bg-[#14213D]/88 backdrop-blur-md p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#F8F5E9]/40 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#94A3B8] tabular-nums">
                      {indexLabel}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5E9]/15 bg-[#0B1426]/65 text-[#F8F5E9]/85 group-hover:bg-[#F8F5E9] group-hover:text-[#0B1426] transition-colors">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display mt-5 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#FFFFFF]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[#CBD5E1]/90">
                    {category.summary}
                  </p>
                </div>

                <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#243653] pt-5">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="text-[14.5px] font-medium text-[#F8F5E9] flex items-baseline gap-1.5"
                    >
                      <span>{skill.name}</span>
                      {skill.note && (
                        <span className="text-xs font-normal text-[#94A3B8]">
                          ({skill.note})
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
