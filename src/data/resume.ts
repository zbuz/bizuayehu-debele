// Single source of truth for the site's content.
// Edit this file to update the website — components only render what is here.

export interface Role {
  title: string;
  company: string;
  location: string;
  start: string; // display text, e.g. "July 2018"
  end: string;
  startYear: number; // used by the career timeline
  endYear: number | null; // null = present
  groups: { heading?: string; points: string[] }[];
}

export interface Metric {
  value: string;
  label: string;
}

export const profile = {
  name: 'Bizuayehu Debele',
  title: 'Senior Software Engineer / Technical Lead',
  stack: ['Java', 'Spring Boot', 'Angular', 'Python', 'AI-Assisted Engineering'],
  region: 'Greater Philadelphia',
  email: 'bizuayehu.debele@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bizuayehudebele-015ab573/',
  // File lives in /public; a relative path works locally and on any host.
  resumePdf: 'Bizuayehu_Debele_Resume.pdf',
  summary:
    'Senior software engineer and technical lead with 12+ years modernizing high-volume retail and banking platforms in Java, Spring Boot microservices and Angular. At QVC, led a team of 6 developers, rearchitected the Product Creation Platform (80% faster work queues for 400 merchandising users) and led the migration of 9M SKUs, 10K vendors and 10M digital assets into STIBO PIM using Python ETL. Drives AI-assisted engineering on the team by authoring GitHub Copilot custom instructions and agent skills that encode team standards. AWS and Microsoft Azure certified.',
};

export const metrics: Metric[] = [
  { value: '12+', label: 'years building enterprise platforms' },
  { value: '80%', label: 'faster work queues (10s → 2s) for 400 users' },
  { value: '9M', label: 'SKUs migrated into STIBO PIM' },
  { value: '10M', label: 'digital assets migrated' },
  { value: '1M+', label: 'online-banking users served' },
  { value: '6', label: 'developers led as technical lead' },
];

export const experience: Role[] = [
  {
    title: 'Senior Software Engineer / Technical Lead',
    company: 'QVC',
    location: 'West Chester, PA',
    start: 'July 2018',
    end: 'Present',
    startYear: 2018.5,
    endYear: null,
    groups: [
      {
        heading: 'Platform architecture and technical leadership',
        points: [
          'Led a team of 6 developers as technical lead for the Product Creation Platform and Vendor Portal (Java/Spring Boot microservices, Angular); architected the core microservices, launched to production and onboarded vendors.',
          'Cut work-queue response time 80% (10s → 2s) for 400 merchandising users through query optimization, caching and pagination, beating the 70% target.',
          'Designed a bulk cost-update feature handling 10,000 products per file (10x the original goal), cutting user effort 80% and retiring that function from the legacy Product Data Management system.',
          'Simplified the platform data model, removing 50% of redundant data and reducing database-lock defects; delivered a zero-touch product-creation design for partner brand Fanatics ahead of schedule.',
          'Redesigned the workflow engine on Camunda BPMN (upgraded 7.13 → 7.18), adding reporting and new QA, Claims and Legal review queues for an on-air product pilot.',
          'Modernized the Advanced Order Module from a monolithic JSP application to Angular and microservices, ahead of schedule.',
          "Kept the stack current: Java 8 → 11 → 17, Spring Boot 2.x → 3.x, JUnit 4 → 5, and migration to QVC's Kubernetes platform; remediated vulnerabilities flagged by Fortify, SonarQube and Snyk.",
          'Lead developer on Programming, Pricing and Planning (P3), building UI and backend features for a rollout with no major incidents.',
        ],
      },
      {
        heading: 'Data migration and PIM modernization (2024 – Present)',
        points: [
          "Led QVC's migration to STIBO PIM: 9M SKUs, 10K vendors and 10M digital assets, plus attributes, classifications, hierarchies and attribute value lists; primary technical liaison between the offshore ETL team, business stakeholders and STIBO.",
          'Built Python ETL pipelines moving merchandising data from three legacy systems into STIBO, replacing manual work with repeatable, validated and secure automation.',
          'Retired the Product Creation Platform end to end (UI, microservices and databases across all environments) and archived repositories per governance standards, reducing operating cost.',
          'Delivered product data, schema and attribute mappings for PIM readiness and supported the design of QVC-to-STIBO data syndication.',
        ],
      },
      {
        heading: 'AI-assisted engineering',
        points: [
          "Authored GitHub Copilot custom instructions and agent skills that encode the team's coding standards, testing patterns and ETL conventions, so AI-generated code matches team practice by default.",
          'Applied Copilot across code generation, refactoring, SQL/ETL scripting, unit tests, code review and documentation, speeding delivery and vulnerability remediation.',
        ],
      },
    ],
  },
  {
    title: 'Application Developer',
    company: 'Citizens Bank',
    location: 'Cranston, RI',
    start: 'April 2014',
    end: 'July 2018',
    startYear: 2014.25,
    endYear: 2018.5,
    groups: [
      {
        points: [
          'Modernized citizensbankonline.com for 1M+ online-banking users, moving the monolithic backend to Java/Spring microservices with an Angular single-page front end.',
          'Designed and built filtered search for payment and transfer history, giving 1M+ customers fast access to their transactions.',
          'Designed and built the Document Center, letting customers search and retrieve banking documents by type and date.',
          'Designed and implemented RESTful APIs integrating core banking applications.',
          'Worked with systems analysts and engineers to assess system constraints, deliver new capabilities and resolve production issues.',
        ],
      },
    ],
  },
];

// Milestones drawn on the career timeline in the hero.
export const milestones: { year: number; label: string }[] = [
  { year: 2016, label: 'M.S. Computer Science' },
  { year: 2021.4, label: 'QVC Spark Award' },
  { year: 2024, label: 'STIBO PIM migration' },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java (8–21)', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML5/CSS'] },
  { group: 'Frameworks', items: ['Spring Boot', 'Spring Framework', 'Hibernate/JPA', 'MyBatis', 'Angular', 'Camunda BPMN', 'JUnit 5'] },
  {
    group: 'AI engineering',
    items: ['GitHub Copilot (custom instructions, agent skills, prompt design)', 'AI-assisted code generation, testing, review and documentation', 'Azure ML'],
  },
  {
    group: 'Data & ETL',
    items: ['Microsoft SQL Server', 'Python ETL pipelines', 'SQL tuning', 'Schema/DDL design', 'STIBO PIM', 'GS1 product data standards'],
  },
  { group: 'Cloud & DevOps', items: ['AWS', 'Microsoft Azure', 'Kubernetes', 'Docker', 'Jenkins', 'CI/CD', 'Git', 'Bitbucket'] },
  { group: 'Quality & security', items: ['Dynatrace', 'SonarQube', 'Fortify', 'Snyk', 'JMeter', 'Rest Assured', 'JWT authentication'] },
  { group: 'Practices', items: ['REST API design', 'Microservices architecture', 'System design', 'Agile/Scrum'] },
];

export const education = [
  {
    degree: 'M.S., Computer Science',
    school: 'Maharishi International University (formerly Maharishi University of Management)',
    place: 'Fairfield, IA',
    year: '2016',
  },
  { degree: 'B.S., Electrical Engineering', school: 'Arba Minch University', place: 'Arba Minch, Ethiopia', year: '' },
];

export const certifications = [
  'AWS Certified Solutions Architect – Associate',
  'AWS Certified Developer – Associate',
  'Microsoft Certified: Azure Data Scientist Associate',
  'Microsoft Certified: Azure Fundamentals',
];

export const awards = ['QVC Spark Award, Q2 2021'];
