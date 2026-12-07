import { ComponentType, SVGProps } from 'react';

interface ExperienceItem {
  id: number;
  company: string;
  year: string;
  role: string;
  link: string;
  workType: string;
  location: string;
  description: string;
  logo: ComponentType<SVGProps<SVGSVGElement>>;
  skills: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    company: 'House Of Inasal',
    year: 'Mar 2026 - Feb 2026',
    workType: 'Remote',
    location: 'Dubai, United Arab Emirates',
    role: 'Fullstack Engineer',
    link: 'trueroas.com',
    description:
      'Oversaw the UI/UX of TrueRoas web application as a developer, resolving user experience bugs, designing intuitive interfaces, and turning design discussions into functional features, while using Hotjar to fix website issues (including unusual errors and mobile user challenges), Firebase and BigQuery to analyze data and improve app performance, and building an SEO-friendly system to boost search visibility.',
    logo: TrueRoasLogo,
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
    logo: TrueRoasLogo,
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
    logo: AnteriorLogo,
    skills: ['Next.js', 'Sass', 'TypeScript', 'Redux', '2+ more']
  }
];

export function TrueRoasLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M40.5715 0.945738C29.4024 3.28538 20.4671 8.37157 12.7503 16.8146C-9.48628 41.1266 -1.5664 80.9006 28.1839 95.1419C35.3931 98.6005 46.0545 100.635 51.9436 99.8212C53.9743 99.5161 53.9744 99.3126 52.6544 96.7695C51.8421 95.2437 51.2328 93.3109 51.2328 92.4971C51.1313 89.5471 49.5067 88.4282 43.6176 87.3092C23.1071 83.5454 9.60268 64.6248 12.8519 44.0766C16.7103 19.3577 44.1253 5.11641 66.3619 16.306C77.3279 21.7991 85.857 33.7008 87.38 45.2973L87.9893 50.5869L92.66 51.8076C95.2999 52.418 97.9399 53.4352 98.6506 54.0455C100.58 55.5714 100.377 45.7042 98.4476 38.0749C91.7461 12.4405 65.8542 -4.24217 40.5715 0.945738Z" />
      <path d="M41.1807 26.6819C36.3069 28.6147 30.2147 34.006 27.6763 38.8888C24.224 45.5008 24.4271 55.8766 28.184 62.2852C31.4331 67.7783 37.5254 72.661 42.9068 74.1869C44.9376 74.6955 46.7652 75.0007 46.8668 74.7972C47.8821 73.78 43.7191 61.3697 41.993 60.149C37.4238 56.8939 35.7992 49.9766 38.5407 44.687C42.9068 36.2439 53.6697 34.9215 59.8635 42.1439C61.1835 43.7715 64.1281 45.0939 68.3926 46.1111L74.7894 47.637L74.1802 44.3818C73.0633 38.8888 68.2911 32.2767 63.0112 29.0215C59.0512 26.4785 56.8174 25.8681 51.3344 25.6647C47.6791 25.5629 43.1099 25.9698 41.1807 26.6819Z" />
      <path d="M49.6083 51.299C49.1006 52.6214 57.6297 92.5989 58.9497 94.6333C60.1681 96.6678 63.2142 95.2437 68.6972 89.7506L74.5864 83.9523L82.6078 91.7851C89.0046 98.0919 91.2384 99.6178 93.6753 99.6178C95.4014 99.6178 97.5337 98.9057 98.346 97.9902C101.595 94.8368 100.275 91.7851 91.8477 83.0368L83.8262 74.5938L89.3092 69.1007C92.863 65.6421 94.8938 62.6921 94.8938 61.2679C94.8938 59.9455 94.6907 58.9283 94.4876 58.9283C94.2845 58.9283 85.1462 56.8938 74.1802 54.3507C52.1467 49.2645 50.4205 49.0611 49.6083 51.299Z" />
    </svg>
  );
}

export function AnteriorLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      aria-hidden="true"
      {...props}
    >
      <defs>
        {/* Gradients */}
        <linearGradient id="b" x1="35%" y1="5%" x2="70%" y2="85%">
          <stop offset="0%" stopColor="#a6a8ab" />
          <stop offset="50%" stopColor="#9a9c9f" />
          <stop offset="100%" stopColor="#c8cacd" />
        </linearGradient>

        <linearGradient id="c" x1="20%" y1="60%" x2="65%" y2="30%">
          <stop offset="0%" stopColor="#76787b" stopOpacity=".65" />
          <stop offset="100%" stopColor="#a6a8ab" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="e" x1="15%" y1="50%" x2="90%" y2="80%">
          <stop offset="0%" stopColor="#b8babc" />
          <stop offset="45%" stopColor="#acaeb0" />
          <stop offset="100%" stopColor="#939598" />
        </linearGradient>

        <linearGradient id="g" x1="5%" y1="85%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#6d6e71" />
          <stop offset="40%" stopColor="#8e9093" />
          <stop offset="75%" stopColor="#acaeb0" />
          <stop offset="100%" stopColor="#939598" />
        </linearGradient>

        <linearGradient id="f" x1="10%" y1="75%" x2="90%" y2="85%">
          <stop offset="0%" stopColor="#a7a9ac" />
          <stop offset="35%" stopColor="#dcdee0" />
          <stop offset="65%" stopColor="#c2c4c6" />
          <stop offset="100%" stopColor="#9d9fa2" />
        </linearGradient>

        {/* Clip paths */}
        <clipPath id="a">
          <path d="M465 55c18-27 53-27 70 1l201 369c20 37-14 78-54 62L372 365c-32-13-43-53-25-83Z" />
        </clipPath>

        <clipPath id="d">
          <path d="M248 492c24-44 78-61 125-43l392 150c43 16 79 49 99 90l131 246c16 31-6 68-41 68H825c-33 0-65-13-89-35L570 818c-68-62-176-42-217 41l-51 99c-15 28-44 45-75 45H52c-32 0-52-35-37-63Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#a)">
        <path fill="url(#b)" d="M300 0h500v520H300z" />
        <path d="M485 20q30 240 270 455l-445 35V20Z" fill="url(#c)" />
      </g>

      <g clipPath="url(#d)">
        <path fill="url(#e)" d="M0 420h1024v600H0z" />
        <path
          d="M105 745c225-125 465-70 635 80 95 83 185 120 284 130v69H0Z"
          fill="url(#f)"
        />
        <path
          d="M105 745c205-35 385 40 525 160 95 80 200 98 394 98v21H0Z"
          fill="url(#g)"
        />
      </g>
    </svg>
  );
}
