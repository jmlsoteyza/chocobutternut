import { ArrowUpRight, ChevronRight } from 'lucide-react';

import Image from 'next/image';

interface ExperienceItem {
  id: number;
  company: string;
  year: string;
  role: string;
  link: string;
  workType: string;
  location: string;
  description: string;
  logo: {
    width: number;
    height: number;
    src: string;
    alt: string;
  };
  skills: string[];
}

const experienceData: ExperienceItem[] = [
  {
    id: 1,
    company: 'House Of Inasal',
    year: 'Mar 2026 - Feb 2026',
    workType: 'Remote',
    location: 'Dubai, United Arab Emirates',
    role: 'Fullstack Engineer',
    link: 'trueroas.com',
    description:
      'Sup, I’m Jom! a frontend engineer who enjoys building great websites and web apps, with a care for craftsmanship and the quality of my work. I usually focus on system design first, then translate those architectural decisions into clean code.',
    logo: {
      width: 20,
      height: 20,
      src: '/reroas_logo.svg',
      alt: 'trueroas logo'
    },
    skills: ['React', 'Next.js', 'UI UX', 'Tailwind CSS']
  },
  {
    id: 2,
    company: 'TrueRoas',
    year: 'Jan 2024 - Mar 2026',
    workType: 'Remote',
    location: 'Stockholm, Sweden',
    role: 'Fullstack Engineer',
    link: 'trueroas.com',
    description:
      'Sup, I’m Jom! a frontend engineer who enjoys building great websites and web apps, with a care for craftsmanship and the quality of my work. I usually focus on system design first, then translate those architectural decisions into clean code.',
    logo: {
      width: 20,
      height: 20,
      src: '/reroas_logo.svg',
      alt: 'trueroas logo'
    },
    skills: [
      'Next.js',
      'Material UI',
      'Cloud Firestore',
      'Google BigQuery',
      '3+ more'
    ]
  },
  {
    id: 3,
    company: 'Anterior',
    year: 'Jan 2024 - Mar 2026',
    workType: 'Remote',
    location: 'Manila, Philippines',
    role: 'Frontend Engineer Intern',
    link: 'www.com',
    description:
      'Sup, I’m Jom! a frontend engineer who enjoys building great websites and web apps, with a care for craftsmanship and the quality of my work. I usually focus on system design first, then translate those architectural decisions into clean code.',
    logo: {
      width: 20,
      height: 20,
      src: '/reroas_logo.svg',
      alt: 'trueroas logo'
    },
    skills: ['Next.js', 'Sass', 'TypeScript', 'Redux', '2+ more']
  }
];

export default function Experience() {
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
          <span className="group hover:text-text-highlight inline-flex cursor-pointer items-center gap-0.5 text-[13px] font-medium tracking-[0.1] transition-colors duration-200">
            VIEW EXPERIENCE
            <ChevronRight
              size={15.5}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </span>
        </div>
        <div className="flex flex-col gap-6 pt-6">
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
              location
            }) => (
              <div
                key={id}
                className="group relative -mx-5 flex cursor-pointer gap-4 overflow-hidden rounded-xl p-5 text-sm transition duration-300 hover:border-white/20 hover:bg-white/[0.04]"
              >
                <div className="flex size-9.5 shrink-0 items-center justify-center rounded-lg border border-white/5 bg-[#0F0F11] transition-colors duration-300 group-hover:border-white/20">
                  <Image {...logo} />
                </div>
                <div className="flex w-full flex-col">
                  <div className="flex w-full items-start justify-between gap-4">
                    <div className="flex flex-col">
                      <div className="inline-flex items-center gap-1">
                        <h3 className="text-text-highlight text-base font-medium">
                          {role}
                        </h3>
                        <ArrowUpRight
                          size={16}
                          strokeWidth={2}
                          color="white"
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </div>
                      <p className="text-text-highlight pt-0.5 font-medium">
                        {company}
                      </p>
                      <div className="inline-flex flex-wrap items-center gap-2 pt-0.5 text-sm">
                        <p>{location}</p>
                        <span className="text-text-small">·</span>
                        <p>{workType}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[13px]">{year}</span>
                  </div>
                  <p className="text-text-primary pt-4 text-[14.5px] leading-relaxed">
                    {description}
                  </p>
                  <div className="flex flex-row flex-wrap gap-2.5 pt-3.5 text-xs">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="border-border-line rounded-md border bg-[#0C0C0F] px-4 py-1.5 text-[13px] leading-tight font-medium text-white/80 transition-colors duration-300 group-hover:text-white"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}

// save 2 card design

// <p>3</p>
// <div className="inline-flex w-full flex-col gap-2">
//   <span>Experience</span>
//   <h1 className="text-text-highlight text-2xl tracking-tight">
//     What I experienced.
//   </h1>
//   <div className="relative flex w-full cursor-pointer gap-4 rounded-xl border border-white/10 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.06),rgba(255,255,255,0.01))] p-5 text-sm before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-[linear-gradient(to_right,transparent,rgba(255,255,255,0.5),transparent)] before:content-['']">
//     <div className="flex size-9.5 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#111]">
//       <Image
//         width={20}
//         height={20}
//         src="/reroas_logo.svg"
//         alt="trueroas logo"
//       />
//     </div>
//     <div className="flex w-full flex-col gap-1">
//       <div className="flex w-full items-start justify-between gap-4">
//         <div className="flex flex-col">
//           <h3 className="text-text-highlight text-base">
//             Fullstack Engineer
//           </h3>
//           <p>TrueRoas</p>
//         </div>
//         <span className="shrink-0 text-xs">2023 - 2024</span>
//       </div>
//       <p className="pt-3 leading-relaxed">
//         Sup, I’m Jom! a frontend engineer who enjoys building great
//         websites and web apps, with a care for craftsmanship and the
//         quality of my work. I usually focus on system design first, then
//         translate those architectural decisions into clean code.
//       </p>
//     </div>
//   </div>
// </div>

// save 2 design
{
  /* <p>2</p>
<div className="inline-flex w-full flex-col gap-2">
  <span>Experience</span>
  <h1 className="text-text-highlight text-2xl tracking-tight">
    What I experienced.
  </h1>
  <div className="group relative w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-5 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]">
    <div className="pointer-events-none absolute -top-24 -right-24 size-48 rounded-full bg-indigo-500/20 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
    <div className="relative flex w-full flex-col gap-4">
      <div className="flex w-full flex-row items-center justify-between">
        <h3 className="text-text-highlight text-base">
          Fullstack Engineer
        </h3>
        <span className="text-xs">2023 - 2024</span>
      </div>
      <div className="inline-flex items-center gap-1.5">
        <p>TrueRoas</p>
        <Image
          width={15}
          height={15}
          src="/reroas_logo.svg"
          alt="trueroas logo"
        />
      </div>
      <p className="leading-relaxed">
        Sup, I’m Jom! a frontend engineer who enjoys building great
        websites and web apps, with a care for craftsmanship and the
        quality of my work. I usually focus on system design first, then
        translate those architectural decisions into clean code.
      </p>
    </div>
  </div>
</div> */
}
