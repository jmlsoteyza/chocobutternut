import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { experienceData } from './experienceData';
import { CSSProperties } from 'react';

export default function ExperienceSection() {
  return (
    <section>
      <div className="flex w-full flex-col">
        <div className="flex flex-row justify-between">
          <div className="inline-flex flex-col">
            <span className="text-[15px]">Experience</span>
            <h1 className="text-text-highlight text-[18px] font-medium tracking-tight">
              My work history.
            </h1>
          </div>
          <a className="flex justify-center" href="experience">
            <span className="group hover:text-text-highlight inline-flex cursor-pointer items-center gap-0.5 text-[13px] font-medium tracking-[0.1] transition-colors duration-200">
              VIEW EXPERIENCE
              <ChevronRight
                size={15.5}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
          </a>
        </div>
        <div className="flex flex-col gap-4 pt-6">
          {experienceData.map(
            ({
              id,
              company,
              year,
              role,
              description,
              logo,
              skills,
              workType,
              location,
              logoSize,
              logoHoverColor
            }) => {
              const Logo = logo;
              return (
                <div
                  key={id}
                  className="group relative -mx-5 flex cursor-pointer gap-5 overflow-hidden rounded-xl px-5.5 py-6 text-sm transition-colors duration-300 ease-out hover:border-white/20 hover:bg-white/4"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/8 bg-[#0F0F11]">
                    <Logo
                      className={`${logoSize ?? 'size-5'} text-white/80 transition-colors duration-300 ease-out group-hover:text-(--logo-hover)`}
                      style={
                        { '--logo-hover': logoHoverColor } as CSSProperties
                      }
                    />
                  </div>
                  <div className="flex w-full flex-col">
                    <div className="flex w-full items-start justify-between gap-4">
                      <div className="flex flex-col">
                        <div className="inline-flex items-center gap-1">
                          <h3 className="text-text-highlight text-base font-semibold">
                            {role}
                          </h3>
                          <ArrowUpRight
                            size={16}
                            strokeWidth={2}
                            color="white"
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                          />
                        </div>
                        <p className="font-medium text-white/80">{company}</p>
                        <div className="inline-flex flex-wrap items-center gap-2 pt-0.5 text-[13px] font-medium">
                          <p>{location}</p>
                          <span className="text-text-small">·</span>
                          <p>{workType}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[13px]">{year}</span>
                    </div>
                    <p className="text-text-primary pt-4 text-[14.5px] leading-5.5">
                      {description}
                    </p>
                    <div className="flex flex-row flex-wrap gap-2 pt-5 text-xs">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[#27272B] bg-[#0C0C0F] px-4.5 py-1.5 text-[13px] leading-tight font-medium text-white/80 transition-colors duration-200 group-hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}
