import { motion } from 'framer-motion';
import { experienceEntries } from '../data/experience';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="ivory-grain bg-[#FFFFFF] dark:bg-[#0F1B33] py-24 sm:py-32 border-t border-[#E5E1D5] dark:border-[#21324F]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B] dark:text-[#94A3B8]">
              04 · Experience
            </p>
            <h2
              id="experience-heading"
              className="font-display mt-3 text-[clamp(2.25rem,3.8vw,3.25rem)] leading-[1.03] tracking-[-0.03em] text-[#0B1426] dark:text-[#F8F5E9] text-balance"
            >
              <span className="font-bold">Experience Beyond</span>{' '}
              <span className="font-normal text-[#243653] dark:text-[#CBD5E1]">
                the Classroom.
              </span>
            </h2>
            <div aria-hidden="true" className="mt-4 h-[2px] w-12 bg-[#0B1426] dark:bg-[#F8F5E9]" />
            <p className="mt-4 text-[15px] leading-[1.7] text-[#243653]/85 dark:text-[#CBD5E1]">
              Hackathons, technical competitions and virtual internship programs shaping practical engineering and teamwork skills.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {experienceEntries.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="relative overflow-hidden grid grid-cols-1 gap-4 rounded-2xl border border-[#E5E1D5] border-l-4 border-l-[#0B1426] dark:border-[#243653] dark:border-l-[#F8F5E9] bg-[#F8F5E9]/45 dark:bg-[#14213D]/55 p-6 sm:grid-cols-12 sm:gap-6 sm:p-7 transition-all duration-200 hover:bg-[#F8F5E9] dark:hover:bg-[#14213D]/90 hover:border-[#14213D]/40 hover:border-l-[#0B1426] dark:hover:border-[#F8F5E9]/30 dark:hover:border-l-[#F8F5E9]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-36 w-56 bg-[radial-gradient(rgba(11,20,38,0.05)_1.25px,transparent_1.25px)] [background-size:12px_12px] [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_75%)] dark:bg-[radial-gradient(rgba(248,245,233,0.05)_1.25px,transparent_1.25px)]"
                />

                <div className="relative z-10 sm:col-span-4 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#0B1426] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#F8F5E9] dark:bg-[#F8F5E9] dark:text-[#0B1426]">
                      {entry.kind}
                    </span>
                    <p className="mt-2 text-sm font-semibold text-[#14213D] dark:text-[#F8F5E9] tabular-nums">
                      {entry.period}
                    </p>
                  </div>
                  <p className="mt-2 sm:mt-0 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {entry.organization}
                  </p>
                </div>

                <div className="relative z-10 sm:col-span-8 sm:border-l sm:border-[#E5E1D5] dark:sm:border-[#243653] sm:pl-6">
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.015em] text-[#0B1426] dark:text-[#FFFFFF]">
                    {entry.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#243653] dark:text-[#F8F5E9]/82">
                    {entry.description}
                  </p>
                  {entry.highlight && (
                    <p className="mt-3 text-sm font-semibold text-[#0B1426] dark:text-[#FFFFFF]">
                      Outcome: {entry.highlight}
                    </p>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
