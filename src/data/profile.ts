// Everything on the site comes from this file.
// It mirrors the LinkedIn profile (linkedin.com/in/vvry) as of Dec 2, 2026.
// Edit here, not in the components, so the site and LinkedIn stay in sync.

export type Role = {
  id: string
  title: string
  company: string
  client?: string
  employment: 'Contract' | 'Full-time'
  start: string
  end: string
  location: string
  workplace: 'Remote' | 'Hybrid' | 'On-site'
  summary: string
  highlights: string[]
  tech: string[]
}

export type SkillGroup = {
  name: string
  items: string[]
}

export type Project = {
  name: string
  status: 'In progress' | 'Ongoing' | 'Live'
  description: string
  tech: string[]
  /** Leave as null until the repo or demo is public. */
  link: { label: string; href: string } | null
}

export type School = {
  school: string
  degree: string
  start: string
  end: string
  note?: string
}

export const profile = {
  name: 'Vamshi Reddy Vem',
  title: 'Frontend Developer',
  intro:
    'I build React and TypeScript apps for clients in insurance, financial services, mortgage, and retail e-commerce.',
  about: [
    "I'm a Frontend Developer with 5+ years of building React and TypeScript apps for clients in insurance, financial services, mortgage, and retail e-commerce.",
    'My career began with mastering the fundamentals of HTML, CSS, Bootstrap, and JavaScript, and has since grown into architecting complex applications for enterprise clients across industries. I care about apps that load fast, work for keyboard and assistive-technology users, and ship with tests that catch problems before users do.',
    "I'm currently working toward a Doctor of Computer Science at Judson University, and I'm open to frontend roles, remote or hybrid, anywhere in the US.",
  ],
  glance: [
    { term: 'Experience', detail: '5+ years in frontend development' },
    { term: 'Core stack', detail: 'React, TypeScript, Next.js, Redux Toolkit' },
    { term: 'Industries', detail: 'Insurance, financial services, mortgage, retail' },
    { term: 'Now', detail: 'Doctor of Computer Science student, Judson University' },
    { term: 'Looking for', detail: 'Frontend roles, remote or hybrid, US' },
  ],
  contact: {
    email: 'vamshiry06@gmail.com',
    linkedin: 'https://www.linkedin.com/in/vvry/',
    github: 'https://github.com/vamshireddyvem',
  },
  /** Put a PDF in /public (for example /public/Vamshi-Reddy-Vem-Resume.pdf) and set its path here to show a Resume button. */
  resumeUrl: null as string | null,
  sourceUrl: 'https://github.com/vamshireddyvem/vamshireddyvem.github.io',
}

export const roles: Role[] = [
  {
    id: 'nationwide',
    title: 'MERN Stack Developer',
    company: 'Nationwide Insurance Company',
    employment: 'Contract',
    start: 'Jul 2024',
    end: 'Jun 2026',
    location: 'Frisco, Texas',
    workplace: 'Hybrid',
    summary:
      "I built and modernized the web apps behind Nationwide's core insurance workflows, claims processing and policy management, using Next.js, React, Node.js, Express, and MongoDB.",
    highlights: [
      'Improved platform performance by 40% with Next.js dynamic routing, lazy loading, image optimization, and backend query tuning',
      'Cut manual onboarding time by 30% by integrating REST APIs with payment gateway and document verification services',
      'Reduced production defects by 25% and kept code coverage above 85% with Jest, React Testing Library, and Supertest',
      'Raised user task completion by 20% through UI/UX improvements and user-flow analysis',
      'Broke a monolith into Node.js/Express microservices, containerized them with Docker, and deployed to AWS EC2 and S3',
      'Secured sensitive insurance data with role-based access control and JWT authentication middleware',
      'Worked with underwriting, claims, and product teams on state management (Redux Toolkit) and frontend architecture for complex claims and policy workflows',
      'Built accessible React components to WCAG 2.1 AA using semantic HTML, ARIA roles, and keyboard navigation',
      'Owned claims and policy features end to end, from design through release',
      'Reviewed code and mentored junior engineers on modern React patterns (hooks, Context API), server-side rendering (SSR), and Node.js middleware',
    ],
    tech: ['Next.js (App Router, Server Components)', 'React', 'Redux Toolkit', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Docker', 'AWS', 'Jest', 'Jira', 'Confluence'],
  },
  {
    id: 'tcs',
    title: 'React Developer',
    company: 'Tata Consultancy Services',
    client: 'DCSG',
    employment: 'Contract',
    start: 'Mar 2024',
    end: 'Jun 2024',
    location: 'Frisco, Texas',
    workplace: 'Remote',
    summary:
      'At TCS, I worked on the customer-facing e-commerce experience for DCSG, building fast, reusable React components that shoppers use every day.',
    highlights: [
      'Cut frontend development time by 30% by turning Figma wireframes into a reusable React component library documented in Storybook',
      'Reduced page load times with code-splitting and lazy loading',
      'Handled complex state with Redux Toolkit and integrated REST APIs for smooth data flow',
      'Validated navigation patterns with stakeholders using Figma prototypes before full development',
      'Shipped releases backed by Jest and React Testing Library unit tests',
      'Worked on an Agile/Scrum team: daily standups, sprint planning, and retrospectives',
    ],
    tech: ['React', 'Redux Toolkit', 'TypeScript', 'Storybook', 'Figma', 'Jest', 'React Testing Library', 'Git', 'Bitbucket', 'Jira'],
  },
  {
    id: 'ntt-data',
    title: 'React.js Developer',
    company: 'NTT DATA',
    client: 'TIAA',
    employment: 'Contract',
    start: 'Mar 2023',
    end: 'Feb 2024',
    location: 'United States',
    workplace: 'Remote',
    summary:
      'Through NTT DATA, I built responsive, cross-platform React applications for TIAA, working across web, mobile, and the Node.js services behind them.',
    highlights: [
      'Built a React Native module with offline-first support that cut data loading times by 60% in low-connectivity areas and raised user experience scores by 40%',
      'Built the logic behind retirement contribution and portfolio trend charts',
      'Rolled out Okta single sign-on across multiple applications to simplify and secure login',
      'Built a single isomorphic, responsive site served to desktop, tablet, and mobile users',
      'Built accessible React components for TIAA to WCAG 2.1 AA, with semantic HTML, ARIA roles, and keyboard navigation',
      'Added Zod schema validation to TypeScript React components and documented components in Storybook',
      'Worked with backend teams on Java 21/Spring Boot API contracts and removed unneeded API calls',
      'Built a Node.js/Express and Socket.io server connecting React to MongoDB, and deployed on GCP (App Engine, Cloud Storage, Firebase)',
      'Automated front-end builds and releases with Jenkins and GitLab/GitHub CI/CD',
    ],
    tech: ['React', 'React Native', 'Redux', 'TypeScript', 'Zod', 'GraphQL', 'Storybook', 'Node.js', 'Express', 'MongoDB', 'Okta SSO', 'GCP', 'Jenkins'],
  },
  {
    id: 'berkadia',
    title: 'UI/UX Developer',
    company: 'Berkadia',
    employment: 'Contract',
    start: 'Sep 2022',
    end: 'Feb 2023',
    location: 'Pennsylvania',
    workplace: 'Remote',
    summary:
      'At Berkadia, I built front-end applications for the mortgage business using React, Node.js/Express, and MongoDB, with a focus on secure, well-tested UI.',
    highlights: [
      'Reduced UI-related defects by 25% with automated testing: React Testing Library unit tests in the CI/CD pipeline, plus Cypress end-to-end tests',
      'Built the logic behind loan charts and calculators: principal, variable rate, EMI, and tenure toggles',
      'Secured page access with HTTP interceptors that attach JWT tokens and auth headers to every call',
      'Improved performance and maintainability with a decoupled server-side rendering setup on Node.js/Express',
      'Built responsive widgets and dynamic, validated forms styled with SASS/SCSS',
      'Worked with MongoDB and Mongoose for high-volume data, and documented APIs in Swagger',
      'Followed TDD/BDD practices in an Agile team using Jira',
    ],
    tech: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'SASS/SCSS', 'Cypress', 'React Testing Library', 'Swagger', 'Git'],
  },
  {
    id: 'standalone',
    title: 'Software Engineer',
    company: 'Standalone IT Solutions',
    employment: 'Full-time',
    start: 'May 2019',
    end: 'Jun 2021',
    location: 'Hyderabad, India',
    workplace: 'On-site',
    summary:
      'I started my career here, building responsive single-page applications with React, Redux, and AngularJS on top of Java Spring and Node.js backends.',
    highlights: [
      'Built SPAs with React Router, Redux, ES6, and Webpack/Grunt',
      'Managed async data flows with Redux Saga and Redux Thunk',
      'Built reusable React/Redux components integrated with Java Spring services, and wired AngularJS routes to Spring Controllers',
      'Developed address book, order return, and order tracking forms with Redux Form',
      'Designed responsive, cross-browser pages with Bootstrap and CSS media queries',
      'Documented REST/HTTP APIs and worked in Git/GitHub feature-branch workflows with pull-request reviews',
    ],
    tech: ['React', 'Redux', 'AngularJS', 'JavaScript (ES6)', 'HTML5', 'CSS3', 'Bootstrap', 'Webpack', 'Node.js', 'Java Spring', 'Git'],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    name: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SASS/SCSS', 'Angular', 'Redux Toolkit', 'NgRx', 'RxJS', 'React hooks', 'Context API'],
  },
  {
    name: 'UI and design systems',
    items: ['Reusable component libraries', 'Storybook', 'Material UI', 'Bootstrap', 'Figma', 'Responsive design', 'Cross-browser compatibility'],
  },
  {
    name: 'Accessibility',
    items: ['WCAG 2.1 AA', 'Semantic HTML', 'ARIA', 'Keyboard navigation'],
  },
  {
    name: 'APIs and backend',
    items: ['REST APIs', 'GraphQL', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Okta SSO', 'Socket.io', 'Java/Spring integration'],
  },
  {
    name: 'Testing',
    items: ['Jest', 'React Testing Library', 'Cypress', 'Jasmine', 'Karma', 'TDD'],
  },
  {
    name: 'Cloud and delivery',
    items: ['AWS (EC2, S3)', 'GCP', 'Firebase', 'Docker', 'Jenkins', 'GitHub Actions', 'GitLab CI/CD', 'Git', 'Agile/Scrum'],
  },
]

export const projects: Project[] = [
  {
    name: 'Personal Finance Tracker',
    status: 'In progress',
    description:
      'A React single-page app with a dashboard, income and expense tracking, a debt payoff planner (avalanche and snowball methods), and savings goals. Data stays in the browser with localStorage.',
    tech: ['React', 'localStorage'],
    link: null,
  },
  {
    name: 'OpenClaw, a personal AI agent',
    status: 'In progress',
    description:
      'An AI agent I run on my own machine. It uses local models through Ollama to monitor Gmail, the Claude API for resume tailoring and daily summaries, and a Telegram bot as its interface.',
    tech: ['Ollama', 'Claude API', 'Telegram Bot API'],
    link: null,
  },
  {
    name: 'Full-stack web development coursework',
    status: 'Ongoing',
    description:
      'The exercises and capstones from the full-stack bootcamp I am working through: Node.js, Express, EJS, REST APIs with Axios, and PostgreSQL.',
    tech: ['Node.js', 'Express', 'EJS', 'PostgreSQL'],
    link: { label: 'View the repo', href: 'https://github.com/vamshireddyvem/Web-Development' },
  },
]

export const education: School[] = [
  {
    school: 'Judson University',
    degree: 'Doctor of Computer Science (DCS)',
    start: 'Jun 2026',
    end: 'Jun 2030',
    note: 'In progress',
  },
  {
    school: 'Trine University',
    // Matches LinkedIn. Change both if your diploma uses a different program name.
    degree: "Master's degree, Information Technology",
    start: 'Aug 2021',
    end: 'May 2023',
  },
  {
    school: 'JNTUH College of Engineering Hyderabad',
    degree: "Bachelor's degree, Electronics and Communications Engineering",
    start: 'Aug 2015',
    end: 'Apr 2019',
  },
]
