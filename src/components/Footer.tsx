import { ArrowUp, Code2, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profileData } from '../data/profile';
import { navLinks } from './Navbar';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#21324F] bg-[#0B1426] text-[#F8F5E9]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-lg font-bold tracking-[0.04em] uppercase text-[#FFFFFF]">
              {profileData.fullName}
            </p>
            <p className="mt-2 text-sm text-[#CBD5E1]">{profileData.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-medium text-[#CBD5E1]">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profileData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243653] text-[#F8F5E9] hover:border-[#F8F5E9] transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profileData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243653] text-[#F8F5E9] hover:border-[#F8F5E9] transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={profileData.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243653] text-[#F8F5E9] hover:border-[#F8F5E9] transition-colors"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <a
              href={profileData.socials.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HackerRank"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243653] text-[#F8F5E9] hover:border-[#F8F5E9] transition-colors"
            >
              <Terminal className="h-4 w-4" />
            </a>
            <a
              href={profileData.socials.email}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#243653] text-[#F8F5E9] hover:border-[#F8F5E9] transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F5E9] text-[#0B1426] hover:bg-[#FFFFFF] transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#21324F] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profileData.fullName}. All Rights Reserved.</p>
          <p>{profileData.location}</p>
        </div>
      </div>
    </footer>
  );
}
