export const profile = {
  name: 'Nayan Dave',
  role: 'Data Analyst',
  location: 'Vadodara, Gujarat, India',
  email: 'nayandave.2023@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nayan-dave-124418351/',
  github: 'https://github.com/Nayan302005',
  githubUsername: 'Nayan302005',
  resumeUrl: '/Nayan_Resume.pdf',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const heroWords = ['SQL', 'Python', 'Power BI', 'Excel', 'Data Visualization', 'Analytics']

export const heroCards = [
  { key: 'analytics', label: 'Analytics', icon: 'chart' },
  { key: 'database', label: 'Database', icon: 'database' },
  { key: 'dashboard', label: 'Dashboard', icon: 'layout' },
] as const


export const aboutCards = [
  {
    title: 'Who I am',
    body: 'A data analyst who treats every dataset as a question waiting to be answered. My foundation is analytical thinking — I look for the pattern before I look for the chart.',
  },
  {
    title: 'My approach',
    body: 'I believe data is valuable only when it helps people make better decisions. My approach as a Data Analyst is to understand the business problem first, then collect, clean, and analyze data to uncover meaningful insights.',
  },
  {
    title: 'My goal',
    body: 'To keep sharpening the loop between raw data and confident decisions — joining a team where analysis is expected to change what happens next, not just describe what already did.',
  },
]

export const stats = [
  { value: 6, suffix: '+', label: 'Projects' },
  { value: 5, suffix: '+', label: 'Tools & Technologies' },
  { value: 3, suffix: '', label: 'Certifications' },
  { value: 100, suffix: '%', label: 'Data Driven' },
]

export type SkillCategory = {
  title: string
  icon: 'code' | 'library' | 'chart' | 'database' | 'brain'
  items: { name: string; level: number }[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    icon: 'code',
    items: [
      { name: 'Python', level: 95 },
      { name: 'SQL', level: 90 },
    ],
  },
  {
    title: 'Libraries',
    icon: 'library',
    items: [
      { name: 'Pandas', level: 80 },
      { name: 'NumPy', level: 80 },
      { name: 'Matplotlib', level: 80 },
      { name: 'Seaborn', level: 40 },
    ],
  },
  {
    title: 'Visualization',
    icon: 'chart',
    items: [
      { name: 'Power BI', level: 80 },
      { name: 'Excel', level: 95 },
    ],
  },
  {
    title: 'Database',
    icon: 'database',
    items: [
      { name: 'MySQL', level: 90 },
      
    ],
  },
  
]

export type ProjectStack = 'MySQL' | 'Python' | 'Power BI' 

export type Project = {
  title: string
  description: string
  impact: string
  stack: ProjectStack[]
  github: string
  demo?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'HR-InsightX',
    description:
      'Designed an interactive Power BI HR Analytics Dashboard to analyze 1,470 employee records, tracking workforce trends, employee attrition, demographics, compensation, and departmental performance.',
    impact: 'Developed 6 KPI cards and multiple interactive visualizationsincluding bar charts, donut charts, treemaps, matrices, and slicersto monitor key HR metrics such as 16.1% attrition rate, average salary, tenure, and workforce distribution. ',
    stack: ['Power BI'],
    github: 'https://github.com/Nayan302005/HR-InsightX',
    demo: undefined,
    featured: true,
  },
  {
    title: 'Linde Supply Chain Analytics',
    description:
      'Developed an end-to-end Supply Chain Analytics solution using Python, MySQL,and Power BI to analyze manufacturing operations, inventory management, logistics, and revenue performance. ',
    impact: 'Designed Executive and Operations dashboards featuring interactive KPI cards, slicers, and visualizations to monitor $10.38M revenue, 100 SKUs, 99.77% forecast accuracy, 42.30% on-time delivery, inventory risk, and manufacturing capacity utilization.',
    stack: ['Python', 'MySQL', 'Power BI'],
    github: 'https://github.com/Nayan302005/Linde-Supply-Chain-Analytics',
  },
  {
    title: 'IBM Customer Churn Analysis',
    description:
      'Performed exploratory data analysis on the IBM Telco Customer Churn dataset using Python to identify key factors influencing customer retention. Cleaned, analyzed, and visualized customer data to uncover actionable business insights and churn patterns.',
    impact: 'Identified high-risk customer segments and key churn drivers, enabling data-driven strategies to improve customer retention and reduce revenue loss.',
    stack: ['Python'],
    github: 'https://github.com/Nayan302005/IBM-Customer-Churn-Analysis',
  },
  {
    title: 'Financial Performance Dashboard',
    description:
      'Developed an interactive Power BI Finance Dashboard to analyze revenue, profit, costs, and product performance across regions and product categories. Integrated dynamic filters and visualizations to uncover sales trends, profitability, and business performance for data-driven decision-making.',
    impact: 'Enabled stakeholders to monitor financial KPIs, identify top-performing products and regions, and optimize business strategies through interactive insights.',
    stack: ['Power BI'],
    github: 'https://github.com/Nayan302005/Financial-Performance-Dashboard',
  },
  {
    title: 'Linde Industrial Gas Dashboard',
    description:
      'Developed an interactive Linde Industrial Gas Sales Dashboard in Power BI to analyze revenue, profit, sales performance, customer trends, and regional sales across gas types and industries. Built dynamic dashboards with KPI cards, maps, drill-down visualizations, and slicers to provide actionable insights into customer and business performance.',
    impact: 'Empowered decision-makers to optimize sales strategies, identify high-value customers and regions, and improve profitability through real-time, data-driven insights.',
    stack: ['Power BI'],
    github: 'https://github.com/Nayan302005/Linde-Industrial-Gas-Dashboard',
  },
  {
    title: 'Deloitte Business Analysis',
    description:
      'Performed business data analysis on a Deloitte-inspired dataset using Python to evaluate revenue, profit, expenses, productivity, client satisfaction, and departmental performance. Created insightful visualizations to identify business trends, compare departmental KPIs, and support data-driven decision-making.',
    impact: 'Delivered actionable insights into departmental performance and operational efficiency, enabling better strategic planning and business optimization.',
    stack: ['Python'],
    github: 'https://github.com/Nayan302005/Deloitte-Business-Analysis',
  },
]

export const projectFilters: Array<ProjectStack | 'All'> = ['All', 'MySQL', 'Python', 'Power BI']

export type EducationItem = {
  course: string
  institute: string
  description: string
  year: string
  icon: 'grad'
}

export const education: EducationItem[] = [
  {
    course: 'Python Bootcamp',
    institute: 'Lets Upgrade',
    description:
      'Core Python bootcamp covering programming fundamentals — data types, control structures, functions and applied problem-solving.',
    year: '2023',
    icon: 'grad',
  },
  {
    course: 'IR 4.0 Technologies',
    institute: 'TechSaksham',
    description:
      'Foundational program in Python, SQL and the basics of AI. Built hands-on experience writing queries, structuring data and exploring AI concepts for data-driven applications.',
    year: '2024',
    icon: 'grad',
  },
  {
    course: 'Python Programming & Database Development',
    institute: 'TOPS Technologies',
    description:
      ' Completed training in Python, OOP, SQL, and relational database management, Developed MySQL database applications and optimized SQL queries. ',
    year: '2025',
    icon: 'grad',
  },
]

export type ExperienceItem = {
  role: string
  org: string
  period: string
  type: 'Internship' 
  points: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: 'Data Analyst Intern',
    org: 'Fresher | Data Analysis Projects',
    period: '2025 – Present',
    type: 'Internship',
    points: [
      'Developed interactive Power BI dashboards to monitor KPIs, revenue, sales, and customer performance',
      'Performed data analysis using Python (Pandas, NumPy, Matplotlib, Seaborn) and SQL',
      'Built business analytics projects based on real-world datasets from IBM, Deloitte, and Linde.',
      'Applied data cleaning, visualization, and storytelling techniques to generate actionable business insights.'
    ],
  },
 
]

export const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
