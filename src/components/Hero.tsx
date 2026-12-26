import { ArrowDown, ArrowUpRight, Code2, Download, Github, Linkedin, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';

const heroHighlights = [
  { value: '8.38', unit: '/ 10', label: 'B.Tech CSE CGPA' },
  { value: '1st Place', unit: 'Hackathon', label: 'KIET × 1M1B with IBM' },
  { value: 'Certified', unit: 'Salesforce', label: 'Platform Developer I' },
  { value: '3 Virtual', unit: 'Internships', label: 'IBM · ServiceNow · APSCHE' },
] as const;

export function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex flex-col justify-center overflow-hidden bg-[#F8F5E9] pt-18 sm:pt-[74px] lg:pt-[72px]"
    >
      {/* Dramatic full-bleed artwork canvas — rich and vivid, never washed out */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 artwork-bg opacity-100"
      />
      {/* Directional contrast veil keeps the artwork bold around edges while lifting foreground clarity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F8F5E9]/88 via-[#F8F5E9]/70 to-[#F8F5E9]/94 lg:bg-gradient-to-r lg:from-[#F8F5E9]/90 lg:via-[#F8F5E9]/68 lg:to-[#14213D]/22"
      />

      {/* Main editorial split */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-4 sm:px-8 sm:py-5 lg:py-4">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-7">
          {/* Left sculpted warm-ivory editorial card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-7 w-full max-w-full overflow-hidden flex flex-col justify-center rounded-[28px] border border-[#14213D]/14 bg-[rgba(248,245,233,0.92)] backdrop-blur-lg p-6 sm:p-8 lg:px-10 lg:py-7 shadow-editorial"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(11,20,38,0.035)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_top_right,black_25%,transparent_80%)]"
            />
            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#14213D]/85">
                <span>Hello, I&apos;m</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#64748B]">
                  /
                </span>
                <span>{profileData.availabilityText}</span>
              </div>

              <h1 className="font-display mt-3 text-[clamp(2.6rem,5vw,4.55rem)] leading-[0.98] tracking-[-0.04em] text-[#0B1426]">
                <span className="block font-bold">Bitra Yagna</span>
                <span className="block font-normal text-[#14213D]/92">
                  Narayana.
                </span>
              </h1>

              <p className="font-display mt-3.5 max-w-xl text-xl sm:text-[22px] font-medium leading-[1.28] tracking-[-0.015em] text-[#14213D] text-balance">
                {profileData.headline}
              </p>

              <p className="mt-2.5 max-w-[58ch] text-[15px] leading-[1.6] text-[#14213D]/88">
                {profileData.heroDescription}
              </p>

              <p className="mt-3 text-[12px] font-medium tracking-[0.06em] uppercase text-[#14213D]/75">
                B.Tech CSE · 3rd Year · Pragati Engineering College · Java, Python &amp; React
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#14213D]/12">
              <div className="flex w-full max-w-full flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#14213D] px-5 py-2.5 text-sm font-medium text-[#F8F5E9] shadow-[0_6px_16px_-8px_rgba(11,20,38,0.5)] hover:bg-[#0B1426] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#14213D]/25 bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#14213D] hover:border-[#14213D] hover:bg-[#F8F5E9] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>

              <div className="mt-4 border-t border-[#E5E1D5] pt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-5 text-[13px] font-medium text-[#14213D]/80">
                  <a
                    href={profileData.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#0B1426] hover:underline decoration-[#0B1426]/65 underline-offset-4 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
                    aria-label="GitHub profile"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profileData.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#0B1426] hover:underline decoration-[#0B1426]/65 underline-offset-4 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
                    aria-label="LinkedIn profile"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profileData.socials.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#0B1426] hover:underline decoration-[#0B1426]/65 underline-offset-4 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
                    aria-label="LeetCode profile"
                  >
                    <Code2 className="h-4 w-4" />
                    <span>LeetCode</span>
                  </a>
                  <a
                    href={profileData.socials.hackerrank}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#0B1426] hover:underline decoration-[#0B1426]/65 underline-offset-4 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
                    aria-label="HackerRank profile"
                  >
                    <Terminal className="h-4 w-4" />
                    <span>HackerRank</span>
                  </a>
                </div>

                <a
                  href="#about"
                  aria-label="Scroll to About section"
                  className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#14213D]/70 hover:text-[#0B1426] transition-colors"
                >
                  <span>Scroll</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right studio portrait card with matching radius, subtle inner border, and dark top scrim bar */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex flex-1 flex-col overflow-hidden rounded-[28px] border border-[#14213D]/18 bg-[#0B1426] shadow-editorial-lg">
              {/* Unfiltered bold original brush-stroke artwork inside the showcase frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 artwork-bg opacity-85"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1426]/60 via-[#0B1426]/18 to-[#0B1426]/82"
              />

              {/* Subtle full-width dark top scrim bar keeping labels sharply legible */}
              <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[#F8F5E9]/16 bg-[#0B1426]/84 backdrop-blur-md px-6 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F8F5E9]">
                <span>Portfolio · 2026</span>
                <span>Chirala, IN</span>
              </div>

              {/* Inner matted portrait frame with matching radius geometry */}
              <div className="relative z-10 flex flex-1 flex-col p-3 sm:p-3.5">
                <figure className="flex flex-1 flex-col overflow-hidden rounded-[18px] border border-[#F8F5E9]/26 ring-1 ring-inset ring-[#F8F5E9]/15 bg-[#0B1426] shadow-xl">
                  <div className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[340px] lg:flex-1 w-full overflow-hidden">
                    <img
                      src={profileData.portraitUrl}
                      alt="Studio portrait of Bitra Yagna Narayana, Computer Science Engineering student"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-[50%_18%] lg:absolute lg:inset-0"
                    />
                  </div>
                  <figcaption className="shrink-0 flex items-center justify-between gap-4 border-t border-[#F8F5E9]/14 bg-[#0B1426]/95 px-5 py-2.5 text-xs text-[#F8F5E9]">
                    <div>
                      <p className="font-display font-semibold text-sm text-[#FFFFFF]">
                        Pragati Engineering College
                      </p>
                      <p className="text-[11.5px] text-[#CBD5E1]">
                        B.Tech Computer Science &amp; Engineering
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#F8F5E9]/90 tabular-nums whitespace-nowrap">
                      3rd Year · 2028
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width verified key facts strip below the hero split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#14213D]/14 bg-[#E5E1D5] lg:grid-cols-4 shadow-editorial"
        >
          {heroHighlights.map((item) => (
            <div
              key={item.label}
              className="bg-[#FFFFFF]/96 backdrop-blur-md px-5 py-3 sm:px-6 sm:py-3.5"
            >
              <p className="font-display text-xl sm:text-[26px] font-bold tracking-[-0.03em] text-[#0B1426] tabular-nums leading-tight">
                <span className="whitespace-nowrap">{item.value}</span>
                <span className="ml-1.5 inline-block text-xs sm:text-sm font-medium text-[#64748B] whitespace-nowrap">
                  {item.unit}
                </span>
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#14213D]/80">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
