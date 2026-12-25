import type { ProjectItem } from '../data/projects';

interface ProjectArtworkProps {
  project: ProjectItem;
  aspectClass?: string;
  hideYear?: boolean;
}

export function ProjectArtwork({
  project,
  aspectClass = 'aspect-[16/10]',
  hideYear = false,
}: ProjectArtworkProps) {
  if (project.screenshotUrl) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#14213D]`}>
        <img
          src={project.screenshotUrl}
          alt={`${project.title} screenshot`}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`${aspectClass} relative w-full overflow-hidden bg-[#0B1426] text-[#F8F5E9] select-none`}
      aria-hidden="true"
    >
      {/* Richer layer of the extracted navy-and-ivory brush-stroke artwork */}
      <div className="absolute inset-0 artwork-bg opacity-[0.34] mix-blend-screen transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#0B1426]/90 via-[#14213D]/55 to-[#0B1426]/35" />

      {/* Minimalist Swiss geometric vector unique to each project */}
      <svg
        viewBox="0 0 400 250"
        className="absolute inset-0 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {project.visualMotif === 'trinetra' && (
          <g stroke="#F8F5E9" strokeOpacity="0.65" strokeWidth="1.4">
            <circle cx="200" cy="125" r="88" strokeOpacity="0.16" strokeDasharray="3 6" />
            <circle cx="200" cy="125" r="64" strokeOpacity="0.28" />
            <path
              d="M96 125C124 78 160 62 200 62C240 62 276 78 304 125C276 172 240 188 200 188C160 188 124 172 96 125Z"
              fill="#0B1426"
              fillOpacity="0.68"
              strokeOpacity="0.92"
              strokeWidth="1.5"
            />
            <circle cx="200" cy="125" r="30" fill="#F8F5E9" fillOpacity="0.14" strokeOpacity="0.9" />
            <circle cx="200" cy="125" r="11" fill="#F8F5E9" fillOpacity="0.92" stroke="none" />
            <line x1="200" y1="36" x2="200" y2="52" strokeOpacity="0.55" />
            <line x1="200" y1="198" x2="200" y2="214" strokeOpacity="0.55" />
            <line x1="68" y1="125" x2="86" y2="125" strokeOpacity="0.55" />
            <line x1="314" y1="125" x2="332" y2="125" strokeOpacity="0.55" />
          </g>
        )}

        {project.visualMotif === 'network' && (
          <g stroke="#F8F5E9" strokeOpacity="0.6" strokeWidth="1.4">
            <line x1="88" y1="78" x2="200" y2="128" />
            <line x1="200" y1="128" x2="312" y2="82" />
            <line x1="200" y1="128" x2="146" y2="192" />
            <line x1="200" y1="128" x2="278" y2="180" />
            <line x1="88" y1="78" x2="312" y2="82" strokeDasharray="3 5" strokeOpacity="0.35" />
            <circle cx="88" cy="78" r="15" fill="#0B1426" strokeOpacity="0.9" />
            <circle cx="312" cy="82" r="17" fill="#0B1426" strokeOpacity="0.9" />
            <circle cx="200" cy="128" r="28" fill="#F8F5E9" fillOpacity="0.16" strokeOpacity="0.95" />
            <circle cx="146" cy="192" r="12" fill="#0B1426" strokeOpacity="0.75" />
            <circle cx="278" cy="180" r="13" fill="#0B1426" strokeOpacity="0.75" />
          </g>
        )}

        {project.visualMotif === 'filter' && (
          <g stroke="#F8F5E9" strokeOpacity="0.6" strokeWidth="1.4">
            <rect x="74" y="60" width="252" height="28" rx="14" fill="#0B1426" fillOpacity="0.65" />
            <rect x="106" y="109" width="188" height="28" rx="14" fill="#0B1426" fillOpacity="0.75" />
            <rect x="138" y="158" width="124" height="28" rx="14" fill="#F8F5E9" fillOpacity="0.2" strokeOpacity="0.95" />
            <line x1="96" y1="74" x2="170" y2="74" strokeOpacity="0.88" />
            <line x1="128" y1="123" x2="210" y2="123" strokeOpacity="0.88" />
            <line x1="160" y1="172" x2="232" y2="172" strokeOpacity="0.95" />
          </g>
        )}

        {project.visualMotif === 'shield' && (
          <g stroke="#F8F5E9" strokeOpacity="0.65" strokeWidth="1.5">
            <path
              d="M200 40L276 70V128C276 170 242 200 200 216C158 200 124 170 124 128V70L200 40Z"
              fill="#0B1426"
              fillOpacity="0.68"
            />
            <path
              d="M200 64L250 85V126C250 158 227 180 200 192C173 180 150 158 150 126V85L200 64Z"
              strokeOpacity="0.38"
              strokeDasharray="4 4"
            />
            <polyline points="178,128 195,144 226,109" stroke="#F8F5E9" strokeWidth="2.5" strokeOpacity="0.95" />
          </g>
        )}

        {project.visualMotif === 'grid' && (
          <g stroke="#F8F5E9" strokeOpacity="0.45" strokeWidth="1.25">
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={78 + col * 64}
                  y={58 + row * 48}
                  width="52"
                  height="36"
                  rx="8"
                  fill={row === 0 && col === 0 ? '#F8F5E9' : '#0B1426'}
                  fillOpacity={row === 0 && col === 0 ? '0.24' : '0.62'}
                />
              )),
            )}
          </g>
        )}

        {project.visualMotif === 'snake' && (
          <g stroke="#F8F5E9" strokeWidth="1.3">
            <rect x="74" y="46" width="252" height="158" rx="14" strokeOpacity="0.3" fill="#0B1426" fillOpacity="0.45" />
            <path
              d="M112 162H192V112H248V82H288"
              strokeOpacity="0.95"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="288" cy="82" r="3.5" fill="#0B1426" stroke="#0B1426" />
            <circle cx="128" cy="82" r="7" fill="#F8F5E9" fillOpacity="0.95" />
          </g>
        )}

        {project.visualMotif === 'campus' && (
          <g stroke="#F8F5E9" strokeOpacity="0.58" strokeWidth="1.35">
            <line x1="68" y1="186" x2="332" y2="186" strokeOpacity="0.78" />
            <rect x="110" y="102" width="54" height="84" rx="6" fill="#0B1426" fillOpacity="0.72" />
            <rect x="173" y="64" width="54" height="122" rx="6" fill="#F8F5E9" fillOpacity="0.18" strokeOpacity="0.92" />
            <rect x="236" y="120" width="54" height="66" rx="6" fill="#0B1426" fillOpacity="0.72" />
            <line x1="200" y1="38" x2="200" y2="64" strokeOpacity="0.88" />
            <circle cx="200" cy="36" r="4.5" fill="#F8F5E9" />
          </g>
        )}
      </svg>

      {/* Top/bottom clean unboxed metadata */}
      <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
        <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F8F5E9]/90">
          <span className="tabular-nums">Project {project.index}</span>
          {!hideYear && <span>{project.year}</span>}
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#F8F5E9]/75">
            {project.status}
          </span>
        </div>
      </div>
    </div>
  );
}
