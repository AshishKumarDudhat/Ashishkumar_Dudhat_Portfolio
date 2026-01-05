
import { Experience, Project, SkillCategory } from './types';

export const PERSONAL_INFO = {
  name: "Ashishkumar Dudhat",
  role: "Lead Engineer",
  location: "Ahmedabad, Gujarat",
  email: "ashishkumardudhat11@gmail.com",
  linkedin: "linkedin.com/in/ashish-dudhat/",
  mobile: "+91 7600908370",
  summary: "Full-Stack Developer with 7+ years of experience building scalable, high-performance web applications using MEAN / MERN stacks. Skilled in React.js, Angular, Next.js, Node.js, NestJS, REST APIs, MongoDB, MySQL, PostgreSQL, and cloud deployments (AWS, GCP, Docker). Strong expertise in performance optimization, CI/CD, API design, payment integrations, and agile delivery. Proven ability to enhance system speed, reliability, and user experience with clean and maintainable code."
};

export const EXPERIENCES: Experience[] = [
  {
    company: "ThirdRock Techkno LLP",
    location: "Ahmedabad, Gujarat",
    role: "Lead Engineer",
    period: "July 2025 – Present",
    points: [
      "Contributed to developing and enhancing web applications using Angular, React.js, Node.js, and NestJS.",
      "Integrating APIs and improving frontend performance with best practices.",
      "Supported cloud deployments on AWS/Docker and optimized API performance.",
      "Collaborated with the team in Agile sprints to deliver features on time."
    ],
    keyContribution: "Improved page load time by implementing lazy loading and API response optimization, resulting in noticeably faster user experience."
  },
  {
    company: "Credify Technologies Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    role: "Senior Full Stack Developer",
    period: "July 2023 – May 2025",
    points: [
      "Built user-friendly web apps with React.js, Angular, and Node.js.",
      "Integrated scalable APIs and Razorpay/Zoop for financial features.",
      "Boosted MongoDB and MySQL performance significantly.",
      "Deployed solutions on AWS (S3, EC2) and Docker with CI/CD pipelines."
    ],
    keyContribution: "Improved website speed by 30% with lazy loading, code splitting, and optimized API calls."
  },
  {
    company: "Priya Softweb Solutions Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    role: "Technical Analyst",
    period: "July 2021 – June 2023",
    points: [
      "Created responsive, SEO-optimized apps with React.js, Angular, and Node.js.",
      "Enhanced functionality with Redux and third-party APIs (payment, authentication).",
      "Deployed smoothly on Google Cloud.",
      "Guided junior developers and led teamwork for cross-browser compatibility."
    ],
    keyContribution: "Cut API response time by 40% with optimized database queries."
  },
  {
    company: "Solution Analysts Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    role: "Software Engineer",
    period: "Aug 2020 – July 2021",
    points: [
      "Built RESTful APIs with Node.js and Express.js, integrating MongoDB and Firebase.",
      "Collaborated with UI/UX designers for feature-rich Angular interfaces.",
      "Automated deployments using Jenkins and Git for version control."
    ],
    keyContribution: "Migrated a legacy AngularJS application to React.js, enhancing scalability."
  },
  {
    company: "Hupp Technologies Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    role: "JavaScript Developer",
    period: "Aug 2017 – July 2020",
    points: [
      "Developed dynamic and scalable web applications using JavaScript, HTML5, CSS3, Angular, and Node.js.",
      "Ensured code quality and seamless collaboration using GitHub and Bitbucket.",
      "Debugged and resolved complex technical issues, enhancing application stability."
    ],
    keyContribution: "Created a reusable component library with Angular and React.js, reducing development time by 20%."
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Creditt+",
    description: "Financial platform delivering instant personal loans and mutual fund services with a paperless process. Enabled access to INR 35,000 in under 15 minutes.",
    tech: ["Flutter", "Angular", "Node.js"],
    caseStudy: {
      problem: "Traditional loan processing was slow, requiring physical presence and days of manual verification.",
      solution: "Engineered a fully digital pipeline with automated credit scoring, e-KYC integration, and real-time bank verification.",
      keyFeatures: ["Paperless onboarding", "Instant credit evaluation", "Biometric authentication", "Automated disbursements"],
      metrics: "Reduced loan approval time from 48 hours to under 15 minutes."
    }
  },
  {
    title: "Beer50",
    description: "E-commerce web portal enabling customers to shop for beers effortlessly.",
    tech: ["React.js", "Node.js"],
    caseStudy: {
      problem: "A fragmented user experience for craft beer discovery and purchasing with high cart abandonment.",
      solution: "Developed a centralized React-based marketplace with intuitive filtering, real-time inventory tracking, and localized shipping logic.",
      keyFeatures: ["Advanced product filtering", "Secure checkout", "Inventory management system", "User rating & discovery"],
      metrics: "30% increase in user retention post-launch due to improved navigation."
    }
  },
  {
    title: "Goally",
    description: "Child schedule customization app for parents with real-time reporting.",
    tech: ["Ionic3", "Angular", "Node.js"],
    caseStudy: {
      problem: "Parents needed a reliable way to manage neurodivergent children's schedules without constant supervision.",
      solution: "Built a cross-platform mobile app with visual schedules, reward systems, and real-time behavioral reporting using WebSocket technology.",
      keyFeatures: ["Real-time synchronization", "Visual schedule builder", "Reward/Token economy", "Data-driven progress reports"],
      metrics: "Helping over 10,000 families manage daily routines more efficiently."
    }
  },
  {
    title: "iTable",
    description: "Restaurant operations portal for orders, reservations, and waste management with multi-language support.",
    tech: ["React.js", "Node.js", "Ionic", "AWS", "MySQL"],
    caseStudy: {
      problem: "Managing high-volume restaurant logistics across multiple branches was prone to inventory leakage and manual errors.",
      solution: "Architected a unified ERP system that syncs inventory, POS data, and table bookings across all locations in real-time.",
      keyFeatures: ["Multi-branch sync", "Predictive waste management", "Dynamic reservation engine", "Automated supplier orders"],
      metrics: "Decreased food waste by 18% through optimized tracking."
    }
  },
  {
    title: "The George",
    description: "Hotel booking platform for The George Lagos with customized payment gateways for USD/NGN.",
    tech: ["React.js", "Node.js", "MySQL", "WooCommerce"],
    caseStudy: {
      problem: "The hotel faced challenges handling dual-currency payments (USD/NGN) securely and automating booking confirmations.",
      solution: "Implemented a custom middleware to handle multi-currency logic and integrated a secure direct-to-bank payment gateway.",
      keyFeatures: ["Dynamic currency switching", "Direct booking engine", "Automated email confirmations", "Admin occupancy dashboard"],
      metrics: "Increased direct website bookings by 40% within the first six months."
    }
  }
];

export const SKILLS: SkillCategory[] = [
  { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Angular", "Redux"] },
  { category: "Backend", items: ["Node.js", "Express.js", "Nest.js", "RESTful APIs"] },
  { category: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL", "Elasticsearch"] },
  { category: "Cloud & DevOps", items: ["AWS (S3, EC2, RDS)", "Google Cloud", "Docker", "Firebase", "CI/CD", "Jenkins"] },
  { category: "Tools", items: ["Git", "Agile", "Jira", "GitHub", "Bitbucket"] }
];
