// All of the site's copy lives here. Replace these placeholders with your own details.
// Leave a social href empty ('') and it shows as plain text. Leave a project href empty and its popup has no link button.

export const site = {
  name: 'Branden Phan',
  role: 'Software Engineer',
  location: 'Toronto',
  headline: 'I build reliable software that solves real problems.',
  intro:
    "A software engineer that loves coding things that work well. I care about emerging technologies and want to learn as much as I possibly can.",
  email: 'branden.phan@gmail.com',
  // To update the resume, replace public/resume.pdf with a file of the same name.
  resume: 'resume.pdf',
  socials: [
    { label: 'GitHub', href: 'https://github.com/brandenphan' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/brandenphan/' },
  ],
}

// location: the city shown beside the dates. Leave it empty ('') to hide it.
// tint: blue, yellow, green or pink. Sets the colour of the image placeholder.
export const projects = [
  {
    title: 'Brock Solutions',
    year: 'Nov 2026 - Present',
    location: 'Kitchener, ON',
    summary: 'Develop and maintain mission-critical baggage handling systems that process hundreds of thousands of bags daily.',
    highlights: [
      'Contribute across full project life cycle, while supporting concurrent projects at various stages of delivery.',
      'Primary software developer on a $24M airport baggage handling system upgrade, completing approximately 80% of software development and contributing to the full project life cycle from February to October.',
      'Led a 14 hour Factory Acceptance Test (FAT), demonstrating system architecture, design decisions, and emulated functionality to 30 customers, achieving 100% customer satisfaction',
      'Authored 4 technical documents covering high-level system architecture, software customizations, support handoff, and commissioning procedures',
      'Coordinated with 7 cross-functional teams and directly engaging with stakeholders to resolve technical issues, communicate requirements, and deliver project milestones',
      'Led training for new hires, providing extensive core product training to 10 employees while continuously improving the training materials and onboarding process',
    ],
    href: '',
    tint: 'blue',
  },
  {
    title: 'Yumebini (Free-lance)',
    year: 'Mar 2024 - Jun 2024',
    location: 'Hamilton, ON',
    summary: 'Customized and optimized Shopify themes using Liquid, designing and building components for a startup\'s storefront.',
    highlights: [
      'Designed and implemented an e-commerce web app on Shopify, collaborating with stakeholders to create a responsive UI that attracted 60+ new customers',
      'Optimized Shopify’s default codebase, refactoring inefficient code to reduce load times by 13%',
      'Built a custom wishlist with HTML, CSS, Liquid, and Shopify’s API, saving the company $10 a month on third-party apps',
      'Wrote comprehensive documentation on custom components and trained administrators to manage the app independently, improving operational efficiency by 50%',
    ],
    href: '',
    tint: 'yellow',
  },
  {
    title: 'Guelph Dental (Free-lance)',
    year: 'May 2022 - Jun 2022',
    location: 'Guelph, ON',
    summary: 'Full-stack development of a React web application for a dental clinic, including database integration for admin-controlled content while creating a customer facing UI.',
    highlights: [
      'Re-engineered a local dentistry web app to replace the built-in GoDaddy app, cutting operational costs by $20 a month and boosting the number of users by 100+',
      'Created front-end components with React, using Chrome Lighthouse to boost app speed by 20%',
      'Developed an admin dashboard using React, Express, and MongoDB, enabling administrators to manage app data and reducing developer involvement by 90%',
      'Integrated a booking system with EmailJS, streamlining client scheduling and saving over 1 hour of daily reception time',
      'Conducted usability testing, resolving 6 UX issues to improve app performance',
    ],
    href: '',
    tint: 'green',
  },
  {
    title: 'Lotus (Free-lance)',
    year: 'Dec 2021 - Mar 2022',
    location: 'Hamilton, ON',
    summary: 'Developed a customer-facing React web application for a local restaurant, focusing on design and usability to meet the needs of the business.',
    highlights: [
      'Collaborated in a team of 4 developers, creating a React web app using TypeScript to increase users by 300+',
      'Designed the project workflow, setting up GitHub tasks and organizing codebases, cutting development time by 1 week',
      'Reviewed pull requests to ensure code consistency and scalability, implementing changes across 20 components and reducing bugs by 20%',
      'Established a comprehensive test suite with Mocha, testing for 1 month and resolving 5 issues to increase app stability',
    ],
    href: '',
    tint: 'pink',
  },
]

// Add another entry here for each degree or program. Leave major, minor or gpa empty ('') to hide that line.
// To update the transcript, replace public/transcript.pdf with a file of the same name. Leave transcript empty ('') to hide the button.
export const education = [
  {
    degree: 'Bachelor of Computing',
    school: 'University of Guelph',
    major: 'Computer Science',
    minor: 'Business',
    gpa: '88%',
    transcript: 'transcript.pdf',
    dates: 'Sep 2019 - Apr 2024',
  },
]

export const about = {
  lead: 'I enjoy working on anything coding related and have been focusing on full-stack. AI has been a tool that I\'ve been learning and using along the way.',
  body: 'I want to keep gaining industry experience and learning about new technology.',
  // icon: a file name in public/skills. To add a skill, put its SVG there and add a line here.
  // The first skill sits in the centre and the rest are spaced evenly around it.
  skills: [
    { name: 'TypeScript', icon: 'typescript.svg' },
    { name: 'JavaScript', icon: 'javascript.svg' },
    { name: 'HTML', icon: 'html.svg' },
    { name: 'CSS', icon: 'css.svg' },
    { name: 'Python', icon: 'python.svg' },
    { name: 'Java', icon: 'java.svg' },
    { name: 'C#', icon: 'csharp.svg' },
  ],
}
