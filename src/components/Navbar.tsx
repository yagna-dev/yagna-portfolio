import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profileData } from '../data/profile';
import { resolveActiveSectionId } from '../utils/portfolioFilters';

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
      const offsets: Array<{ id: string; top: number }> = [];
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          offsets.push({ id: link.id, top: el.offsetTop });
        }
      }
      setActiveId(resolveActiveSectionId(offsets, window.scrollY, 160));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F8F5E9]/95 backdrop-blur-lg border-b border-[#14213D]/14 shadow-[0_8px_30px_-20px_rgba(11,20,38,0.22)]'
          : 'bg-[#F8F5E9]/88 backdrop-blur-md border-b border-[#14213D]/12'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-[72px]">
        <a
          href="#home"
          className="font-display text-xl font-bold tracking-[-0.04em] text-[#0B1426] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14213D]"
          aria-label="Bitra Yagna Narayana — Home"
        >
          {profileData.monogram}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5"
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14213D] ${
                  isActive
                    ? 'text-[#0B1426] font-semibold'
                    : 'text-[#14213D]/85 hover:text-[#0B1426]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#14213D] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[13px] font-medium whitespace-nowrap shrink-0 bg-[#14213D] text-[#F8F5E9] hover:bg-[#0B1426] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex xl:hidden h-10 w-10 items-center justify-center rounded-full border border-[#14213D]/25 bg-[#FFFFFF]/85 text-[#14213D] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-[#E5E1D5] bg-[#F8F5E9] px-5 py-5"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-1 sm:grid-cols-2">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between px-3 py-2 text-sm font-medium border-b border-[#E5E1D5]/70 transition-colors ${
                    isActive
                      ? 'text-[#0B1426] font-semibold'
                      : 'text-[#64748B] hover:text-[#14213D]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs text-[#14213D]">Current</span>
                  )}
                </a>
              );
            })}
          </div>
          <div className="mt-4 sm:hidden">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#14213D] text-[#F8F5E9] text-sm font-medium"
            >
              Let&apos;s Connect
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
