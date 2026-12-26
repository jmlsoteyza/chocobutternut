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
      'Sup, I’m Jom! a frontend engineer who enjoys building great websites and web apps, with a care for craftsmanship and the quality of my work.',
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
      'Sup, I’m Jom! a frontend engineer who enjoys building great websites and web apps, with a care for craftsmanship and the quality of my work.',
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
      'Sup, I’m Jom! a frontend engineer who enjoys building great websites and web apps, with a care for craftsmanship and the quality of my work.',
    skills: ['React', 'Nextjs', 'TypeScript'],
    pageLink: 'this is a page link to whole card',
    caseStudyLink: 'link',
    githubLink: 'links',
    imageSrc: 'assets/projects-images/hoi1.webp'
  }
];
