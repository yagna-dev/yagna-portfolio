import { GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { educationEntries } from '../data/education';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative overflow-hidden ivory-grain bg-[#F8F5E9] dark:bg-[#0B1426] py-24 sm:py-32 border-t border-[#E5E1D5] dark:border-[#21324F]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full border border-[#0B1426]/[0.045] artwork-bg opacity-[0.04] [mask-image:radial-gradient(circle,black_30%,transparent_72%)]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-[#0B1426]/10 dark:border-[#21324F] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B] dark:text-[#94A3B8]">
              05 · Education
            </p>
            <h2
              id="education-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.03em] text-[#0B1426] dark:text-[#F8F5E9] text-balance"
            >
              <span className="font-bold">My Academic</span>{' '}
              <span className="font-normal text-[#243653] dark:text-[#CBD5E1]">Journey.</span>
            </h2>
            <div aria-hidden="true" className="mt-4 h-[2px] w-12 bg-[#0B1426] dark:bg-[#F8F5E9]" />
          </div>
          <p className="text-sm font-medium text-[#64748B] dark:text-[#94A3B8]">
            Andhra Pradesh, India
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {educationEntries.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`relative overflow-hidden rounded-[24px] border p-8 sm:p-10 shadow-editorial transition-all duration-300 ${
                edu.isCurrent
                  ? 'lg:col-span-7 border-[#14213D] bg-[#0B1426] text-[#F8F5E9]'
                  : 'lg:col-span-5 border-[#E5E1D5] border-t-[3px] border-t-[#0B1426] dark:border-[#243653] dark:border-t-[#F8F5E9] bg-[#FFFFFF] dark:bg-[#14213D]/70 text-[#0B1426] dark:text-[#F8F5E9] hover:-translate-y-1 hover:border-[#14213D]/35 hover:border-t-[#0B1426] hover:shadow-editorial-lg'
              }`}
            >
              {edu.isCurrent && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 artwork-bg opacity-[0.16] mix-blend-screen"
                />
              )}
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-[11px] font-semibold tracking-[0.14em] uppercase opacity-75">
                      <span>{edu.period}</span>
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      <span>{edu.status}</span>
                    </div>
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                        edu.isCurrent
                          ? 'bg-[#F8F5E9]/14 text-[#F8F5E9]'
                          : 'border border-[#0B1426]/15 bg-[#F8F5E9] dark:bg-[#0B1426] text-[#14213D] dark:text-[#F8F5E9]'
                      }`}
                    >
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display mt-6 text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-base font-medium opacity-92">{edu.branch}</p>
                  <p className="mt-2 text-sm opacity-75">{edu.institution}</p>

                  <p className="mt-6 text-[15px] leading-[1.7] opacity-85 max-w-xl">
                    {edu.description}
                  </p>
                </div>

                <div
                  className={`mt-8 flex items-baseline justify-between border-t pt-6 ${
                    edu.isCurrent
                      ? 'border-[#F8F5E9]/20'
                      : 'border-[#E5E1D5] dark:border-[#243653]'
                  }`}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70">
                    {edu.scoreLabel}
                  </span>
                  <span className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] tabular-nums">
                    {edu.scoreValue}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
