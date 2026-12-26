interface ProjectItem {
  id: number;
  title: string;
  description: string;
  skills: string[];
  pageLink: string;
  caseStudyLink: string;
  githubLink: string;
  imageSrc: string;
}

export const projectItems: ProjectItem[] = [
  {
    id: 1,
    title: 'AGC Surveying and Appraisal Services',
    description:
      'AGC Surveying and Appraisal Services needed an easier way to turn inspection records into PDF reports. I built a web app where their forms save as theyre filled in and download as a finished PDF.',
    skills: ['React', 'Nextjs', 'TypeScript'],
    pageLink: 'this is a page link to whole card',
    caseStudyLink: 'link',
    githubLink: 'links',
    imageSrc: 'assets/projects-images/agc-main2.webp'
  },
  {
    id: 2,
    title: 'TrueRoas',
    description:
      'TrueRoas is an ad tracker that gives online stores real data from Shopify, custom stores and Meta ads. As a Fullstack Engineer on the team, I built part of its data pipeline and fixed ad-tracking calculations, so pages load faster and the numbers match.',
    skills: ['React', 'Nextjs', 'TypeScript'],
    pageLink: 'this is a page link to whole card',
    caseStudyLink: 'link',
    githubLink: 'links',
    imageSrc: 'assets/projects-images/trueroas-main2.webp'
  },
  {
    id: 3,
    title: 'House Of Inasal',
    description:
      'House Of Inasal, a Filipino restaurant in the UAE, needed people to find its menu and promos through local search. I handled it from design system to deployment, with technical SEO built in.',
    skills: ['React', 'Nextjs', 'TypeScript'],
    pageLink: 'this is a page link to whole card',
    caseStudyLink: 'link',
    githubLink: 'links',
    imageSrc: 'assets/projects-images/hoi1.webp'
  }
];
