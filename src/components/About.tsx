import { motion } from 'framer-motion';
import { Compass, Layers, Sparkles } from 'lucide-react';
import { aboutPillars, profileData } from '../data/profile';

const pillarIcons = [Compass, Layers, Sparkles];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden ivory-grain bg-[#F8F5E9] dark:bg-[#0B1426] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full border border-[#0B1426]/[0.045] artwork-bg opacity-[0.04] [mask-image:radial-gradient(circle,black_30%,transparent_72%)]"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B] dark:text-[#94A3B8]">
              01 · Profile
            </p>
            <h2
              id="about-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.03em] text-[#0B1426] dark:text-[#F8F5E9] text-balance"
            >
              <span className="font-bold">A Little</span>{' '}
              <span className="font-normal text-[#243653] dark:text-[#CBD5E1]">
                About Me.
              </span>
            </h2>
            <div aria-hidden="true" className="mt-4 h-[2px] w-12 bg-[#0B1426] dark:bg-[#F8F5E9]" />

            {/* Sculptural Career Objective plate with subtle cropped artwork corner */}
            <div className="relative mt-9 overflow-hidden rounded-2xl bg-[#14213D] p-7 text-[#F8F5E9] shadow-editorial">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full artwork-bg opacity-35 mix-blend-screen"
              />
              <p className="relative z-10 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#CBD5E1]">
                Career Objective
              </p>
              <p className="font-display relative z-10 mt-3 text-lg font-medium leading-[1.45] text-[#FFFFFF]">
                {profileData.careerObjective}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-8 space-y-5 text-[15.5px] sm:text-[17px] leading-[1.75] text-[#243653] dark:text-[#F8F5E9]/84 max-w-[64ch]">
            <p className="font-display border-l-2 border-[#0B1426] dark:border-[#F8F5E9] pl-5 text-xl sm:text-2xl font-medium leading-[1.45] tracking-[-0.015em] text-[#0B1426] dark:text-[#FFFFFF]">
              {profileData.aboutParagraphs[0]}
            </p>
            {profileData.aboutParagraphs.slice(1).map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Sculpted editorial pillar cards with alternating focal emphasis */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {aboutPillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? Compass;
            const isMiddle = index === 1;
            return (
              <motion.article
                key={pillar.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                  isMiddle
                    ? 'border-[#14213D] bg-[#0B1426] text-[#F8F5E9] shadow-editorial-lg'
                    : 'border-[#E5E1D5] border-t-[3px] border-t-[#0B1426] dark:border-[#243653] dark:border-t-[#F8F5E9] bg-[#FFFFFF] dark:bg-[#14213D]/70 text-[#0B1426] dark:text-[#F8F5E9] shadow-editorial hover:border-[#14213D]/35 hover:border-t-[#0B1426]'
                }`}
              >
                {isMiddle && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 artwork-bg opacity-[0.14] mix-blend-screen"
                  />
                )}
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`font-display text-4xl font-bold tracking-[-0.04em] tabular-nums ${
                      isMiddle ? 'text-[#F8F5E9]/35' : 'text-[#0B1426]/20 dark:text-[#F8F5E9]/20'
                    }`}
                  >
                    {pillar.index}
                  </span>
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      isMiddle
                        ? 'bg-[#F8F5E9]/12 text-[#F8F5E9]'
                        : 'border border-[#0B1426]/15 bg-[#F8F5E9] dark:bg-[#0B1426] text-[#14213D] dark:text-[#F8F5E9]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="font-display relative z-10 mt-6 text-2xl font-bold tracking-[-0.02em]">
                  {pillar.title}
                </h3>
                <p
                  className={`relative z-10 mt-3 text-[15px] leading-[1.68] ${
                    isMiddle ? 'text-[#CBD5E1]' : 'text-[#243653]/85 dark:text-[#CBD5E1]'
                  }`}
                >
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
