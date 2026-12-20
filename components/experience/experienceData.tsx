import { ComponentType, ReactNode, SVGProps } from 'react';

interface ExperienceItem {
  id: number;
  company: string;
  year: string;
  role: string;
  link: string;
  workType: string;
  location: string;
  description: string;
  highlights: ReactNode[];
  skills: string[];
  // logo
  logo: ComponentType<SVGProps<SVGSVGElement>>;
  logoSize?: string;
  logoHoverColor?: string;
  logoSizeExperience?: string;
}

export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    company: 'House Of Inasal',
    year: 'Jan 2026 - March 2026',
    workType: 'Remote',
    location: 'Dubai, United Arab Emirates',
    role: 'Frontend Engineer',
    link: 'trueroas.com',
    description:
      'Contracted to build the official website for House Of Inasal, a home for its menu, promotions and brand that is easy for local searchers to find. I designed the interface and design system, built it with Next.js and Tailwind CSS, and set up technical SEO (metadata, sitemaps, structured data, local SEO, image and page-speed optimization), tracked through Search Console and Vercel Analytics.',
    highlights: [
      <>
        Designed and developed the official website for a{' '}
        <span className="text-text-highlight font-medium">
          UAE-based Filipino restaurant
        </span>
        , showcasing its menu, promotions, and brand through a responsive,
        user-friendly experience on both mobile and desktop. Built with{' '}
        <span className="text-text-highlight font-medium">Next.js</span> and{' '}
        <span className="text-text-highlight font-medium">Tailwind CSS</span>{' '}
        for a fast, maintainable, and consistent interface.
      </>,
      <>
        Implemented{' '}
        <span className="text-text-highlight font-medium">
          on-page and technical SEO
        </span>
        , including metadata, a sitemap, robots.txt, and semantic HTML, so
        search engines can properly crawl and index the site.
      </>,
      <>
        Configured and managed{' '}
        <span className="text-text-highlight font-medium">
          Google Search Console
        </span>{' '}
        to monitor search performance, track indexing status, and catch crawl
        issues early, keeping the site visible in search results.
      </>,
      <>
        Integrated{' '}
        <span className="text-text-highlight font-medium">
          Vercel Analytics
        </span>{' '}
        to track website traffic and understand how visitors interact with the
        site.
      </>,
      <>
        Improved{' '}
        <span className="text-text-highlight font-medium">page speed</span> and
        user experience through image optimization, lazy loading, and other
        modern web performance practices.
      </>
    ],
    skills: ['React', 'Next.js', 'UI UX', 'Tailwind CSS'],
    logo: HouseOfInasalLogo,
    logoHoverColor: '#27272A',
    logoSize: 'size-6'
  },
  {
    id: 2,
    company: 'TrueRoas',
    year: 'Nov 2023 - Dec 2025',
    workType: 'Remote',
    location: 'Stockholm, Sweden',
    role: 'Fullstack Engineer',
    link: 'trueroas.com',
    description:
      'Joined TrueRoas, an ad-tracking and revenue analytics platform for e-commerce businesses, as a full-time engineer. helping shape UI/UX decisions with the design team and fixing usability issues, contributing to 30% company growth as more users subscribed and built part of the Firebase-to-BigQuery pipeline, fixing ad-tracking errors so the numbers matched the real data and loaded faster.',
    highlights: [
      <>
        Worked closely with the design team and was a key voice in{' '}
        <span className="text-text-highlight font-medium">UI/UX decisions</span>
        , including the mobile version of the web app, so the experience stayed
        consistent and usable across devices.
      </>,
      <>
        Improved spacing, readability, and overall ease of use early in my
        tenure, making the app cleaner and simpler to navigate for new and
        existing users. Following these improvements, the company saw a{' '}
        <span className="text-text-highlight font-medium">
          30% reduction in churn
        </span>{' '}
        over the next few months.
      </>,
      <>
        Used <span className="text-text-highlight font-medium">Hotjar</span>{' '}
        (session recordings and heatmaps) to identify the root causes of UI/UX
        bugs and understand where users got stuck, especially in the{' '}
        <span className="text-text-highlight font-medium">
          login and sign-up flows
        </span>
        . Turned those findings into targeted fixes, reducing friction at the
        points where users were most likely to drop off.
      </>,
      <>
        Set up and maintained the login and sign-up pages, including proper URL
        configuration and{' '}
        <span className="text-text-highlight font-medium">
          security practices
        </span>
        , so account access was both smooth and secure.
      </>,
      <>
        Onboarded new customers with different setups and needs, including{' '}
        <span className="text-text-highlight font-medium">Shopify stores</span>,{' '}
        <span className="text-text-highlight font-medium">
          Facebook-based accounts
        </span>
        , and custom stores. Made frontend and UI changes tailored to each
        customer type, so every customer got an onboarding flow and interface
        that fit how they actually run their business.
      </>,
      <>
        Diagnosed and fixed incorrect calculations in{' '}
        <span className="text-text-highlight font-medium">
          individual ad tracking
        </span>
        , traced back to data issues in{' '}
        <span className="text-text-highlight font-medium">Firebase</span>,
        restoring accurate performance numbers customers rely on for ad
        decisions.
      </>,
      <>
        Engineered part of the data pipeline that syncs{' '}
        <span className="text-text-highlight font-medium">Firebase</span> data
        to <span className="text-text-highlight font-medium">BigQuery</span> for
        analytics, which improved data load performance in the web app.
      </>,
      <>
        Set up <span className="text-text-highlight font-medium">SEO</span> for
        the web app and kept improving it, increasing visibility in search
        results across browsers and search engines (Chrome, Safari, and others)
        to support marketing and bring in more{' '}
        <span className="text-text-highlight font-medium">organic traffic</span>
        .
      </>
    ],
    skills: [
      'Next.js',
      'Material UI',
      'Cloud Firestore',
      'Google BigQuery',
      '3+ more'
    ],
    logo: TrueRoasLogo,
    logoHoverColor: '#4357E0'
  },
  {
    id: 3,
    company: 'Anterior',
    year: 'July 2022 - Sep 2022',
    workType: 'Remote',
    location: 'Manila, Philippines',
    role: 'Frontend Engineer Intern',
    link: 'www.com',
    description:
      "Joined Anteriore, helping maintain and improve the company's web application by building new features, fixing bugs, and refining the user experience. Modernized a legacy Next.js JavaScript codebase by migrating it to TypeScript, updating deprecated libraries, and resolving TypeScript and Redux issues to ensure reliable builds and deployments.",
    highlights: [
      <>
        Maintained the company website by adding{' '}
        <span className="text-text-highlight font-medium">new features</span>{' '}
        and keeping the user experience stable and bug-free.
      </>,
      <>
        Migrated the legacy Next.js JavaScript codebase to the{' '}
        <span className="text-text-highlight font-medium">
          latest version of Next.js with TypeScript
        </span>
        , improving type safety, maintainability, and functionality.
      </>,
      <>
        Debugged errors caused by{' '}
        <span className="text-text-highlight font-medium">
          deprecated library versions
        </span>
        , upgraded them to current releases, and optimized performance along the
        way.
      </>,
      <>
        Fixed{' '}
        <span className="text-text-highlight font-medium">
          TypeScript and Redux errors
        </span>{' '}
        that were blocking deployment, ensuring successful builds and a more
        reliable, accessible site.
      </>,
      <>
        <span className="text-text-highlight font-medium">
          Refactored the codebase
        </span>{' '}
        to improve structure, readability, and maintainability, making it easier
        for the team to build on.
      </>
    ],
    skills: ['Next.js', 'Sass', 'TypeScript', 'Redux', '2+ more'],
    logo: AnteriorLogo,
    logoHoverColor: '#fff'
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

export function HouseOfInasalLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="100"
      height="100"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="36 18 452 452"
      aria-hidden="true"
      {...props}
    >
      <defs>
        <mask id="house-cutout">
          <rect width="512" height="512" fill="currentColor" />
          <circle cx="264" cy="322" r="99" fill="currentColor" />
        </mask>
      </defs>
      <circle cx="264" cy="322" r="99" fill="white" />
      <g fill="white" mask="url(#house-cutout)">
        <rect x="136" y="102" width="47" height="17" rx="5" />
        <path d="M137 125 H183 V188 H137 Z" />
        <rect x="339" y="125" width="65" height="16" rx="5" />
        <path d="M347 139 H395 V192 H347 Z" />
        <path d="M264 78 L56 254 C52 257 52 262 56 265 L71 281 C74 284 79 284 82 281 L107 260 V420 H421 V260 L446 281 C449 284 454 284 457 281 L472 265 C476 262 476 257 472 254 L264 78 Z" />
        <rect x="109" y="245" width="310" height="205" />
        <path d="M46 456 C42 456 42 448 48 448 H56 C54 443 51 439 48 436 C54 438 59 441 62 446 C60 440 57 435 53 431 C61 433 67 437 71 443 C70 436 67 429 63 423 C72 426 78 432 82 440 C85 431 86 422 84 413 C92 420 97 430 99 442 C101 434 104 427 109 421 V448 H421 V421 C426 427 429 434 431 442 C433 430 438 420 446 413 C444 422 445 431 448 440 C452 432 458 426 467 423 C463 429 460 436 459 443 C463 437 469 433 477 431 C473 435 470 440 468 446 C471 441 476 438 482 436 C479 439 476 443 474 448 H474 C480 448 480 456 476 456 Z" />
      </g>
      <g transform="translate(264, 344) scale(0.84) translate(-253, -346)">
        <path
          fill="#3F3F46"
          d="M306 276 C303 271 298 268 294 268 C293 271 294 274 295 276 C291 273 286 272 282 274 C283 276 285 278 287 279 C282 278 277 279 275 282 C278 286 284 287 290 286 C284 291 279 298 274 306 C265 319 253 329 239 331 C231 332 225 329 221 325 C219 307 209 291 193 286 C181 282 169 287 163 296 C161 299 163 302 167 302 C170 302 173 301 175 300 C168 304 162 310 160 317 C159 320 162 321 165 320 C168 319 170 318 172 317 C167 322 164 328 164 334 C164 337 167 338 170 336 C172 335 174 334 176 332 C172 339 170 347 172 354 C173 357 176 357 178 354 C180 352 181 349 182 346 C182 353 184 360 188 365 C190 367 193 366 194 363 C194 361 194 358 194 356 C198 366 203 376 211 383 C219 390 229 393 239 395 C241 400 245 404 250 406 L254 422 C249 423 244 425 241 428 H289 C286 425 280 423 273 423 L268 405 C274 402 278 397 279 391 C298 388 315 378 324 362 C332 349 332 333 327 318 C329 320 332 322 335 321 C339 320 341 315 339 310 C338 307 335 304 333 302 L347 299 C344 295 339 292 334 291 C336 286 336 280 333 275 C331 272 329 271 327 273 C326 275 325 278 325 280 C322 274 317 269 312 268 C310 268 309 270 309 273 C309 275 310 277 310 279 C308 278 307 277 306 276 Z"
        />
      </g>
      <g transform="translate(321, 28) scale(0.84)">
        <path
          fill="#FF1212"
          d="M64.5 6C62 24 47 33 43 48C38 41 37 33 37 33C22 44 15 62 18 81C21 103 40 120 62 120C86 120 105 101 105 76C105 56 96 42 84 35C86 43 83 51 79 54C77 35 66 23 64.5 6Z"
        />
        <path
          fill="#FF7700"
          d="M61.5 38C58 51 48 58 46 69C43 64 42 58 42 58C32 66 28 79 31 92C34 107 47 118 61 118C76 118 89 106 89 90C89 77 83 68 75 63C76 68 74 73 71 75C70 62 63 52 61.5 38Z"
        />
        <path
          fill="#FFEE00"
          d="M60 66C57 74 51 79 50 86C48 83 47 79 47 79C41 84 39 92 41 100C43 109 51 116 60 116C69 116 77 109 77 99C77 91 73 85 68 82C69 85 67 88 65 90C64 81 61 75 60 66Z"
        />
      </g>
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
        <linearGradient id="b" x1="35%" y1="5%" x2="70%" y2="85%">
          <stop offset="0%" stopColor="currentColor" />
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="100%" stopColor="currentColor" />
        </linearGradient>
        <linearGradient id="c" x1="20%" y1="60%" x2="65%" y2="30%">
          <stop offset="0%" stopColor="#000" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#000" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="e" x1="15%" y1="50%" x2="90%" y2="80%">
          <stop offset="0%" stopColor="currentColor" stopOpacity={0.75} />
          <stop offset="45%" stopColor="currentColor" stopOpacity={0.65} />
          <stop offset="100%" stopColor="currentColor" stopOpacity={0.5} />
        </linearGradient>
        <linearGradient id="f" x1="10%" y1="75%" x2="90%" y2="85%">
          <stop offset="0%" stopColor="currentColor" />
          <stop offset="35%" stopColor="currentColor" />
          <stop offset="65%" stopColor="currentColor" />
          <stop offset="100%" stopColor="currentColor" />
        </linearGradient>
        <linearGradient id="g" x1="5%" y1="85%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#000" stopOpacity={0.5} />
          <stop offset="40%" stopColor="#000" stopOpacity={0.35} />
          <stop offset="75%" stopColor="#000" stopOpacity={0.15} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.3} />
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
