'use client';

import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '@/components/Icons';
import { profile } from '@/data/profile';

const LIGHT_SECTION_IDS = new Set(['about', 'experience', 'skills', 'resume']);

export default function SocialSidebars() {
  const [onLight, setOnLight] = useState(false);

  useEffect(() => {
    const checkSurface = () => {
      const sampleY = window.innerHeight - 120;
      const sections = document.querySelectorAll<HTMLElement>('main section[id]');
      let isLight = false;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= sampleY && rect.bottom >= sampleY) {
          isLight = LIGHT_SECTION_IDS.has(section.id);
          break;
        }
      }
      setOnLight(isLight);
    };

    checkSurface();
    window.addEventListener('scroll', checkSurface, { passive: true });
    window.addEventListener('resize', checkSurface, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkSurface);
      window.removeEventListener('resize', checkSurface);
    };
  }, []);

  const iconClass = onLight
    ? 'text-[#172520]/85 hover:text-[#1e6144]'
    : 'text-[#C8D4CE] hover:text-[#83E6B2]';

  const lineClass = onLight ? 'bg-[#172520]/40' : 'bg-[#83E6B2]/35';

  return (
    <>
      {/* Left Sidebar: Social Links */}
      <div
        className="hidden lg:flex fixed bottom-0 left-8 z-40 flex-col items-center gap-6"
        aria-label="Social links sidebar"
      >
        <ul className="flex flex-col items-center gap-5 m-0 p-0 list-none">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className={`${iconClass} hover:-translate-y-1 transition-all duration-200 block p-1`}
            >
              <GithubIcon size={20} />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className={`${iconClass} hover:-translate-y-1 transition-all duration-200 block p-1`}
            >
              <LinkedinIcon size={20} />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className={`${iconClass} hover:-translate-y-1 transition-all duration-200 block p-1`}
            >
              <Mail size={20} />
            </a>
          </li>
        </ul>
        {/* Vertical line extending downward */}
        <div
          className={`w-px h-28 transition-colors duration-200 ${lineClass}`}
          aria-hidden="true"
        />
      </div>

      {/* Right Sidebar: Vertical Email */}
      <div
        className="hidden lg:flex fixed bottom-0 right-8 z-40 flex-col items-center gap-6"
        aria-label="Email sidebar"
      >
        <a
          href={`mailto:${profile.email}`}
          className={`${iconClass} hover:-translate-y-1 transition-all duration-200 text-xs font-semibold tracking-widest font-mono [writing-mode:vertical-rl] py-2`}
        >
          {profile.email}
        </a>
        {/* Vertical line extending downward */}
        <div
          className={`w-px h-28 transition-colors duration-200 ${lineClass}`}
          aria-hidden="true"
        />
      </div>
    </>
  );
}
