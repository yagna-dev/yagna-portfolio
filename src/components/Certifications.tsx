import { useEffect, useMemo, useState } from 'react';
import { Award, ExternalLink, FileCheck2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  certificationDomains,
  certificationsData,
  virtualInternshipsData,
  type CertificationDomain,
  type CertificationItem,
} from '../data/certifications';
import { filterCertifications, isValidExternalUrl } from '../utils/portfolioFilters';

export function Certifications() {
  const [selectedDomain, setSelectedDomain] = useState<CertificationDomain | 'All'>('All');
  const [activeCert, setActiveCert] = useState<CertificationItem | null>(null);

  const availableDomains = useMemo(
    () =>
      certificationDomains.filter(
        (domain) => domain === 'All' || certificationsData.some((cert) => cert.domain === domain),
      ),
    [],
  );

  const visibleCerts = useMemo(
    () => filterCertifications(certificationsData, selectedDomain),
    [selectedDomain],
  );

  useEffect(() => {
    if (!activeCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeCert]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="ivory-grain bg-[#FFFFFF] dark:bg-[#0F1B33] py-24 sm:py-32 border-t border-[#E5E1D5] dark:border-[#21324F]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B] dark:text-[#94A3B8]">
              06 · Credentials
            </p>
            <h2
              id="certifications-heading"
              className="font-display mt-3 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.03] tracking-[-0.03em] text-[#0B1426] dark:text-[#F8F5E9] text-balance"
            >
              <span className="font-bold">Learning Beyond</span>{' '}
              <span className="font-normal text-[#243653] dark:text-[#CBD5E1]">Classrooms.</span>
            </h2>
            <div aria-hidden="true" className="mt-4 h-[2px] w-12 bg-[#0B1426] dark:bg-[#F8F5E9]" />
          </div>
          <p className="max-w-md text-sm leading-[1.68] text-[#64748B] dark:text-[#CBD5E1]">
            Certifications, cohorts and virtual internship programs across AI, cloud, cybersecurity and problem-solving. Only verified dates are shown.
          </p>
        </div>

        {/* Rounded pill filter bar */}
        <div
          role="tablist"
          aria-label="Filter certifications by domain"
          className="mt-9 flex flex-wrap items-center gap-2 border-b border-[#0B1426]/10 dark:border-[#21324F] pb-5"
        >
          {availableDomains.map((domain) => {
            const active = selectedDomain === domain;
            return (
              <button
                key={domain}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedDomain(domain)}
                className={`min-h-[40px] rounded-full px-5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] dark:focus-visible:outline-[#F8F5E9] ${
                  active
                    ? 'bg-[#0B1426] text-[#F8F5E9] dark:bg-[#F8F5E9] dark:text-[#0B1426] shadow-sm'
                    : 'bg-[#F8F5E9]/70 dark:bg-[#14213D]/55 border border-[#E5E1D5] dark:border-[#243653] text-[#243653] hover:text-[#0B1426] hover:border-[#14213D]/40 dark:text-[#CBD5E1] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {domain}
              </button>
            );
          })}
          <span className="ml-auto text-xs font-medium text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            {visibleCerts.length} {visibleCerts.length === 1 ? 'credential' : 'credentials'}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {visibleCerts.map((cert) => {
            const hasLink = isValidExternalUrl(cert.credentialUrl);
            return (
              <article
                key={cert.id}
                className="group flex flex-col justify-between rounded-xl border border-[#E5E1D5] border-t-[3px] border-t-[#0B1426] bg-[#FFFFFF] dark:border-[#243653] dark:border-t-[#F8F5E9] dark:bg-[#14213D]/60 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#14213D]/40 hover:border-t-[#0B1426] hover:shadow-[0_14px_30px_-14px_rgba(11,20,38,0.18)] dark:hover:border-[#F8F5E9]/35 dark:hover:border-t-[#F8F5E9]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#64748B] dark:text-[#94A3B8]">
                      {cert.domain}
                    </span>
                    <Award
                      className="h-4 w-4 shrink-0 text-[#14213D]/65 dark:text-[#F8F5E9]/65 transition-colors duration-200 group-hover:text-[#0B1426] dark:group-hover:text-[#F8F5E9]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-display mt-3.5 text-[16px] font-bold leading-[1.3] text-[#0B1426] dark:text-[#F8F5E9]">
                    {cert.title}
                  </h3>

                  <p className="mt-2 text-xs font-medium text-[#243653]/85 dark:text-[#CBD5E1]">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#E5E1D5]/70 dark:border-[#243653] pt-3.5">
                  <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8] tabular-nums truncate">
                    {cert.completionDate ?? 'Date pending'}
                  </span>

                  {hasLink ? (
                    <a
                      href={cert.credentialUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B1426] underline decoration-[#14213D]/35 underline-offset-4 hover:decoration-[#0B1426] dark:text-[#F8F5E9] dark:decoration-[#F8F5E9]/35 dark:hover:decoration-[#F8F5E9] whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>View Certificate</span>
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B1426] underline decoration-[#14213D]/35 underline-offset-4 hover:decoration-[#0B1426] dark:text-[#F8F5E9] dark:decoration-[#F8F5E9]/35 dark:hover:decoration-[#F8F5E9] whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>View Certificate</span>
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Virtual Internships subsection */}
        <div
          id="virtual-internships"
          className="mt-16 border-t border-[#E5E1D5] dark:border-[#21324F] pt-12"
        >
          <div className="rounded-2xl border border-[#E5E1D5] dark:border-[#21324F] bg-[#F8F5E9]/50 dark:bg-[#0B1426]/60 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#64748B] dark:text-[#94A3B8]">
                  Hands-On Experience
                </p>
                <h3 className="font-display mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0B1426] dark:text-[#F8F5E9]">
                  Virtual Internships
                </h3>
              </div>
              <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                {virtualInternshipsData.length}{' '}
                {virtualInternshipsData.length === 1 ? 'internship' : 'internships'}
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {virtualInternshipsData.map((internship, idx) => {
                const hasLink = isValidExternalUrl(internship.credentialUrl);
                const indexLabel = String(idx + 1).padStart(2, '0');
                return (
                  <article
                    key={internship.id}
                    className="group relative overflow-hidden flex flex-col justify-between rounded-xl border border-[#1E2F4D] bg-[#0B1426] p-6 sm:p-7 text-[#F8F5E9] transition-all duration-200 hover:-translate-y-1 hover:border-[#F8F5E9]/40 hover:shadow-[0_18px_36px_-18px_rgba(11,20,38,0.55)]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(248,245,233,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(248,245,233,0.05)_1px,transparent_1px)] [background-size:28px_28px]"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-7 w-9 items-center justify-center rounded-md border border-[#F8F5E9]/35 text-[11px] font-semibold tracking-[0.08em] text-[#F8F5E9] tabular-nums">
                          {indexLabel}
                        </span>
                        <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#CBD5E1]/85">
                          {internship.domain}
                        </span>
                      </div>

                      <h4 className="font-display mt-5 text-[17px] font-bold leading-[1.3] text-[#F8F5E9]">
                        {internship.title}
                      </h4>

                      <p className="mt-2 text-xs font-medium text-[#CBD5E1]">
                        {internship.issuer}
                      </p>
                    </div>

                    <div className="relative z-10 mt-7 flex items-center justify-between gap-3 border-t border-[#F8F5E9]/15 pt-4">
                      <span className="text-[11px] text-[#CBD5E1]/80 tabular-nums">
                        {internship.completionDate ?? 'Date pending'}
                      </span>

                      {hasLink && (
                        <a
                          href={internship.credentialUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F8F5E9] underline decoration-[#F8F5E9]/35 underline-offset-4 hover:decoration-[#F8F5E9] whitespace-nowrap shrink-0 transition-colors"
                        >
                          <span>View Certificate</span>
                          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                            →
                          </span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Certificate preview modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1426]/78 p-4 backdrop-blur-sm"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[24px] border border-[#E5E1D5] dark:border-[#243653] bg-[#FFFFFF] dark:bg-[#0B1426] p-6 sm:p-8 text-[#14213D] dark:text-[#F8F5E9] shadow-editorial-lg"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E1D5] dark:border-[#243653] text-[#14213D] dark:text-[#F8F5E9] hover:border-[#14213D] dark:hover:border-[#F8F5E9]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#64748B] dark:text-[#94A3B8]">
                {activeCert.issuer}
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {activeCert.domain}
              </p>

              <h3
                id="cert-modal-title"
                className="font-display mt-2 pr-8 text-2xl font-bold tracking-[-0.02em]"
              >
                {activeCert.title}
              </h3>

              <div className="mt-6 rounded-2xl border border-dashed border-[#E5E1D5] dark:border-[#243653] bg-[#F8F5E9] dark:bg-[#14213D]/50 p-6 text-center">
                {activeCert.certificateImageUrl ? (
                  <img
                    src={activeCert.certificateImageUrl}
                    alt={`${activeCert.title} certificate`}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-72 w-auto object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3 py-4">
                    <FileCheck2 className="h-8 w-8 text-[#14213D]/60 dark:text-[#F8F5E9]/60" />
                    <p className="text-sm font-medium text-[#14213D] dark:text-[#F8F5E9]">
                      Certificate copy available on request
                    </p>
                    <p className="max-w-sm text-xs leading-[1.6] text-[#64748B] dark:text-[#CBD5E1]">
                      A verified scan or credential link will be attached to this entry when published.
                    </p>
                  </div>
                )}
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm border-t border-[#E5E1D5] dark:border-[#21324F] pt-4">
                <div>
                  <dt className="text-xs text-[#64748B] dark:text-[#94A3B8]">Completion Date</dt>
                  <dd className="mt-0.5 font-medium tabular-nums">
                    {activeCert.completionDate ?? 'Not yet added'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748B] dark:text-[#94A3B8]">Verification Link</dt>
                  <dd className="mt-0.5 font-medium">
                    {isValidExternalUrl(activeCert.credentialUrl) ? 'Available' : 'Not yet added'}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                {isValidExternalUrl(activeCert.credentialUrl) && (
                  <a
                    href={activeCert.credentialUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0B1426] px-5 py-2 text-xs font-medium text-[#F8F5E9]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Verify Credential</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  className="inline-flex min-h-[42px] items-center rounded-full border border-[#E5E1D5] dark:border-[#243653] px-6 py-2 text-xs font-medium text-[#14213D] dark:text-[#F8F5E9]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
