import { Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { achievementsData } from '../data/achievements';

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden ivory-grain bg-[#F8F5E9] dark:bg-[#0B1426] py-24 sm:py-32 border-t border-[#E5E1D5] dark:border-[#21324F]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full border border-[#0B1426]/[0.045] artwork-bg opacity-[0.04] [mask-image:radial-gradient(circle,black_30%,transparent_72%)]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-b border-[#0B1426]/10 dark:border-[#21324F] pb-6">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B] dark:text-[#94A3B8]">
            06 · Recognition
          </p>
          <h2
            id="achievements-heading"
            className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.03em] text-[#0B1426] dark:text-[#F8F5E9] text-balance"
          >
            <span className="font-bold">Milestones &amp;</span>{' '}
            <span className="font-normal text-[#243653] dark:text-[#CBD5E1]">Achievements.</span>
          </h2>
          <div aria-hidden="true" className="mt-4 h-[2px] w-12 bg-[#0B1426] dark:bg-[#F8F5E9]" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {achievementsData.map((item, idx) => {
            const isNavy = idx === 0;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`relative overflow-hidden flex flex-col justify-between rounded-[24px] border p-8 sm:p-9 shadow-editorial transition-all duration-300 hover:-translate-y-1 ${
                  isNavy
                    ? 'border-[#14213D] bg-[#0B1426] text-[#F8F5E9]'
                    : 'border-[#E5E1D5] border-t-[3px] border-t-[#0B1426] dark:border-[#243653] dark:border-t-[#F8F5E9] bg-[#FFFFFF] dark:bg-[#14213D]/70 text-[#0B1426] dark:text-[#F8F5E9] hover:border-[#14213D]/35 hover:border-t-[#0B1426]'
                }`}
              >
                {isNavy && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 artwork-bg opacity-[0.16] mix-blend-screen"
                  />
                )}
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-4xl font-bold tracking-[-0.04em] tabular-nums ${
                        isNavy ? 'text-[#F8F5E9]/38' : 'text-[#0B1426]/20 dark:text-[#F8F5E9]/20'
                      }`}
                    >
                      {item.index}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${
                        isNavy
                          ? 'bg-[#F8F5E9]/14 text-[#F8F5E9]'
                          : 'border border-[#0B1426]/15 bg-[#F8F5E9] dark:bg-[#0B1426] text-[#14213D] dark:text-[#F8F5E9]'
                      }`}
                    >
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-display mt-6 text-xl sm:text-2xl font-bold leading-[1.22] tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-[14.5px] leading-[1.68] opacity-85">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
