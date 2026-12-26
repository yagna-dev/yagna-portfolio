import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import { codingProfilesData } from '../data/achievements';
import { isValidExternalUrl } from '../utils/portfolioFilters';

const profileIcons = {
  leetcode: Code2,
  github: Github,
  linkedin: Linkedin,
};

export function CodingProfiles() {
  return (
    <section
      id="profiles"
      aria-labelledby="profiles-heading"
      className="ivory-grain bg-[#FFFFFF] dark:bg-[#0F1B33] py-24 sm:py-28 border-t border-[#E5E1D5] dark:border-[#21324F]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 border-b border-[#0B1426]/10 dark:border-[#21324F] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B] dark:text-[#94A3B8]">
              08 · Profiles
            </p>
            <h2
              id="profiles-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.03em] text-[#0B1426] dark:text-[#F8F5E9] text-balance"
            >
              <span className="font-bold">Where I</span>{' '}
              <span className="font-normal text-[#243653] dark:text-[#CBD5E1]">Code.</span>
            </h2>
            <div aria-hidden="true" className="mt-4 h-[2px] w-12 bg-[#0B1426] dark:bg-[#F8F5E9]" />
          </div>
          <p className="max-w-sm text-sm leading-[1.65] text-[#64748B] dark:text-[#CBD5E1]">
            Consistent practice, open repositories and professional updates across core developer platforms.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {codingProfilesData.map((profile) => {
            const Icon = profileIcons[profile.id];
            const hasUrl = isValidExternalUrl(profile.profileUrl);
            return (
              <article
                key={profile.id}
                className="flex flex-col justify-between rounded-[22px] border border-[#E5E1D5] border-t-[3px] border-t-[#0B1426] dark:border-[#243653] dark:border-t-[#F8F5E9] bg-[#F8F5E9]/55 dark:bg-[#14213D]/60 p-7 transition-all duration-200 hover:-translate-y-1 hover:bg-[#F8F5E9] hover:border-[#14213D]/35 hover:border-t-[#0B1426] hover:shadow-editorial dark:hover:bg-[#14213D]/95"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0B1426] dark:text-[#FFFFFF]">
                      {profile.platform}
                    </h3>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF] dark:bg-[#0B1426] border border-[#0B1426]/15 dark:border-[#243653] text-[#14213D] dark:text-[#F8F5E9]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8] truncate">
                    {profile.handle}
                  </p>
                  <p className="mt-4 text-sm leading-[1.68] text-[#243653] dark:text-[#F8F5E9]/82">
                    {profile.description}
                  </p>

                  <dl className="mt-5 space-y-2.5 border-t border-[#E5E1D5] dark:border-[#243653] pt-4 text-xs">
                    {profile.highlights.map((fact) => (
                      <div key={fact.label} className="flex items-baseline justify-between gap-3">
                        <dt className="text-[#64748B] dark:text-[#94A3B8]">{fact.label}</dt>
                        <dd className="font-semibold text-[#0B1426] dark:text-[#F8F5E9] text-right tabular-nums">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-7">
                  {hasUrl ? (
                    <a
                      href={profile.profileUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B1426] px-5 py-2.5 text-xs font-medium text-[#F8F5E9] hover:bg-[#243653] dark:bg-[#F8F5E9] dark:text-[#0B1426] dark:hover:bg-[#E5E1D5] transition-colors"
                    >
                      <span>{profile.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <div className="flex min-h-[44px] w-full items-center justify-center rounded-full border border-dashed border-[#64748B]/50 px-4 py-2.5 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                      Profile Link Pending
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
