import { Icons } from '@/components/icons';
import { ECHARTING_CASE_STUDY, WEBHIMS_CASE_STUDY } from '@/data/case-studies';
import { BookOpen, CodeIcon, HomeIcon, NotebookIcon } from 'lucide-react';

export const DATA = {
  name: 'Allan Jhon P. Sionosa',
  role: 'Full-Stack Web Developer',
  heroLocation: 'Quezon City, Philippines',
  initials: 'AJ',
  url: 'https://aj-portfolio-one.vercel.app',
  location: 'Quezon City, CP Garcia, U.P Campus',
  locationLink: 'https://maps.app.goo.gl/ZMBNyYt1VLErZdoz7',
  description:
    'I build healthcare websites and applications with React, Next.js, TypeScript, and .NET, from appointment booking to clinical documentation.',
  summary:
    'At Comlogik Business Systems, I work on healthcare websites and hospital applications as a Full-Stack Web Developer. My work spans React and Next.js interfaces, TypeScript, C#/.NET APIs, and SQL Server. In team projects such as E-Charting and WEBHIMS, I’ve built and improved prescription entry, authenticated examination-result viewing, doctor scheduling, billing deductions, and PDF report options.',
  avatarUrl: '/me.jpg',
  skills: [
    'React',
    'Next.js',
    'Typescript',
    'Node.js',
    'C#',
    '.NET',
    'Javascript',
    'MSSQL',
    'Erlang',
    'TailwindCSS',
  ],
  navbar: [
    { href: '/', icon: HomeIcon, label: 'Home' },
    { href: '/blog', icon: NotebookIcon, label: 'Blog' },
    { href: '/projects', icon: CodeIcon, label: 'Projects' },
  ],
  contact: {
    email: 'allansionosa@gmail.com',
    tel: '09512385721',
    social: {
      GitHub: {
        name: 'GitHub',
        url: 'https://github.com/allansionosa',
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/allan-jhon-sionosa-554294242/',
        icon: Icons.linkedin,

        navbar: true,
      },
      email: {
        name: 'Send Email',
        url: 'allansionosa@gmail.com',
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: 'Comlogik Business Systems',
      badges: [],
      location: 'On-site',
      title: 'Full-Stack Web Developer',
      href: 'https://comlogikph.com/',
      logoUrl: '/comlogik.png',
      start: 'Oct 2023',
      end: 'Present',
      highlights: [
        'Built prescription entry, retrieval, and finalization in E-Charting across React forms, ASP.NET Core endpoints, and SQL Server operations.',
        'Updated examination PDF viewing with authenticated API requests, patient-specific state, and a retry action for failed loads.',
        'Improved WEBHIMS doctor scheduling with form validation, duplicate-submit guards, and backend checks for overlapping schedules.',
      ],
      links: [
        { label: 'E-Charting case study', href: '/projects/e-charting' },
        { label: 'WEBHIMS case study', href: '/projects/webhims' },
      ],
    },
    {
      company: 'Pandora Technology Solutions Inc.',
      badges: [],
      location: 'On-site',
      title: 'Web Developer',
      logoUrl: '',
      start: 'Aug 2022',
      end: 'Feb 2023',
      highlights: [
        'Developed responsive websites with user-friendly interfaces and search engine optimization.',
      ],
      links: [],
    },
  ],
  training: [
    {
      organization: 'JRA Technologies Inc.',
      title: 'Erlang Bootcamp',
      logoUrl: '/jra.jpg',
      start: 'May 2023',
      end: 'Aug 2023',
      description:
        'Studied functional programming with Erlang, including coding standards and best practices.',
    },
  ],
  education: [
    {
      school: 'Polytechnic University of the Philippines',
      href: 'https://www.pup.edu.ph/',
      degree: 'DICT',
      logoUrl: '/PUPLogo.png',
      start: '2019',
      end: '2022',
    },
  ],
  projects: [
    {
      title: 'E-Charting',
      featured: true,
      applicationUrl: ECHARTING_CASE_STUDY.applicationUrl,
      href: '/projects/e-charting',
      // dates: 'Jan 2024 - Feb 2024',
      active: true,
      description: ECHARTING_CASE_STUDY.summary,
      technologies: ECHARTING_CASE_STUDY.technologies,
      links: [
        {
          type: 'Read case study',
          href: '/projects/e-charting',
          icon: <BookOpen aria-hidden="true" className="size-3" />,
        },
        {
          type: 'Web Application',
          href: 'https://webhims-echart.comlogikph.com/',
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: '/case-studies/echarting-examination.jpg',
      imageAlt: 'E-Charting examination result viewer displaying a synthetic demonstration report.',
      imageCaption: 'Examination result viewer with demonstration data.',
      // video: '#',
    },
    {
      title: 'Next Health Diagnostics',
      featured: false,
      linkType: 'website',
      href: 'https://nexthealth.ph',
      // dates: 'Jan 2024 - Feb 2024',
      active: true,
      description:
        'Diagnostics provider website.',
      technologies: [
        'Next.js',
        'Typescript',
        'TailwindCSS',
        'Ant D',
        '.NET',
        'MSSQL',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://nexthealth.ph',
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: '/nhd.png',
      // video: '#',
    },
    {
      title: 'HMICare',
      featured: false,
      linkType: 'website',
      href: 'https://www.hmicare.com.ph/',
      // dates: 'Jan 2024 - Feb 2024',
      active: true,
      description:
        'Hospital website.',
      technologies: [
        'Next.js',
        'Typescript',
        'TailwindCSS',
        'shacn/ui',
        '.NET',
        'MSSQL',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://www.hmicare.com.ph/',
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: '/hmicare.png',
      // video: '#',
    },
    {
      title: 'MLMC',
      featured: false,
      linkType: 'preview',
      href: 'https://new.mlmc.com.ph/',
      // dates: 'Jan 2024 - Feb 2024',
      active: false,
      description:
        'My first Comlogik hospital website. Screenshot preview.',
      technologies: [
        'Next.js',
        'Typescript',
        'TailwindCSS',
        'Ant D',
        '.NET',
        'MSSQL',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://new.mlmc.com.ph/',
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: '/mlmc.png',
      // video: '#',
    },
    {
      title: 'WEBHIMS',
      featured: true,
      applicationUrl: WEBHIMS_CASE_STUDY.applicationUrl,
      href: '/projects/webhims',
      // dates: 'Jan 2024 - Feb 2024',
      active: true,
      description: WEBHIMS_CASE_STUDY.summary,
      technologies: WEBHIMS_CASE_STUDY.technologies,
      links: [
        {
          type: 'Read case study',
          href: '/projects/webhims',
          icon: <BookOpen aria-hidden="true" className="size-3" />,
        },
        {
          type: 'Web Application',
          href: 'https://webhims.comlogikph.com/',
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: '/case-studies/webhims-report-options.jpg',
      imageAlt: 'WEBHIMS financial report selector with date filters and the table-line option enabled.',
      imageCaption: 'Report options preview using a simulated API; no financial records are loaded.',
      // video: '#',
    },
    // {
    //   title: 'To do App',
    //   href: 'https://todo-app-gules-five.vercel.app/',
    //   // dates: 'Jan 2024 - Feb 2024',
    //   active: true,
    //   description:
    //     'Like the other react developers, I tried creating a To do List App. but this time, its a PWA.',
    //   technologies: ['React.js', 'Typescript', 'Emotion CSS', 'MUI'],
    //   links: [
    //     {
    //       type: 'Progressive Web App',
    //       href: 'https://todo-nzwutltj0-aj-sionosas-projects.vercel.app/',
    //       icon: <Icons.globe className="size-3" />,
    //     },
    //   ],
    //   image: '/todolist.png',
    //   // video: '#',
    // },
  ],
} as const;

export const FEATURED_PROJECTS = DATA.projects.filter(project => project.featured === true);
export const ADDITIONAL_PROJECTS = DATA.projects.filter(project => project.featured === false);
