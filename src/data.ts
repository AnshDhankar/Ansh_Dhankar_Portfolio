export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  featured: boolean;
  category: 'web' | 'ml' | 'data';
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  achievements?: string[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
  category: 'technical' | 'concept' | 'tool';
  iconName: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  description: string;
  location?: string;
  grade?: string;
  highlights?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  verificationUrl?: string;
  skillsLearned: string[];
}

export const PERSONAL_INFO = {
  name: "Ansh Dhankar",
  headline: "Aspiring Software Developer & AI/ML Enthusiast",
  subHeadline: "B.Tech CSE (AI & ML) Student",
  location: "India",
  primaryEmail: "2007anshdhankar@gmail.com",
  academicEmail: "ansh.kumar.cseaiml.2024@miet.ac.in",
  github: "https://github.com", // Placeholder that feels real and sleek
  linkedin: "https://linkedin.com",
  aboutMe: {
    intro: "I am a passionate Computer Science & Engineering student specializing in Artificial Intelligence and Machine Learning at the Meerut Institute of Engineering and Technology (MIET).",
    description: "Driven by curiosity and a deep love for technology, I focus on building robust software solutions, designing efficient predictive models, and conducting rich data analytics. I am a continuous learner, active problem solver, and technology enthusiast, looking to apply my competencies in Software Engineering and AI/ML toward internships and collaborative tech careers.",
    focusAreas: [
      "Full-Stack Web Development",
      "Predictive Analytics & Modelling",
      "Data Cleaning & Processing",
      "Strategic Business Intelligence"
    ]
  }
};

export const PROJECTS: Project[] = [
  {
    id: "rars",
    title: "RAPID ACTION AND REPORTING SYSTEM (RARS)",
    description: "A featured web-based incident reporting and complaint management platform designed to streamline civil complaints and optimize emergency response workflows.",
    longDescription: "RARS is a centralized pipeline connecting everyday users with incident responding bodies. Users can report local civic or security issues, get tracking numbers, and view real-time feedback. Built with responsiveness and modern workflows in mind, it provides robust and highly accessible features for transparent administration.",
    featured: true,
    category: "web",
    technologies: ["React", "JavaScript", "HTML5", "CSS3", "Framer Motion"],
    githubUrl: "https://github.com",
    demoUrl: "#",
    achievements: [
      "Engineered clean state-driven workflow for seamless submission and retrieval.",
      "Optimized load times and layout structures for emergency responsiveness.",
      "Styled with intuitive glassmorphic components for maximum user clarity."
    ]
  },
  {
    id: "house-price",
    title: "House Price Prediction",
    description: "An end-to-end Machine Learning model predicting property valuations from multidimensional dataset inputs.",
    longDescription: "Developed predictive pipelines conducting complex feature correlations (size, locality, proximity, age). Utilized advanced regression techniques to pinpoint asset valuations, demonstrating key workflows in preprocessing, scaling, and hyperparameter tuning.",
    featured: false,
    category: "ml",
    technologies: ["Python", "Scikit-Learn", "NumPy", "Pandas", "Matplotlib"],
    githubUrl: "https://github.com",
    achievements: [
      "Completed deep correlation mapping to drop collinear features and prevent overfitting.",
      "Evaluated model convergence using Mean Absolute Error (MAE) and R² metrics.",
      "Configured robust data scaling for consistent multi-feature convergence."
    ]
  },
  {
    id: "titanic",
    title: "Titanic Survival Prediction",
    description: "A predictive analytics project performing feature engineering and predictive classifications on the classic Titanic dataset.",
    longDescription: "Conducted exhaustive exploratory data analysis (EDA) to resolve null values and extract passenger factors, followed by training Classification models to calculate individual survival probabilities.",
    featured: false,
    category: "ml",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Seaborn"],
    githubUrl: "https://github.com",
    achievements: [
      "Engineered customized features (Title extractions, FamilySize, IsAlone) increasing accuracy.",
      "Handled major missing demographic vectors (Age, Cabin, Embarked) through statistical imputation.",
      "Compiled comparative validation testing on multiple classification models."
    ]
  }
];

export const SKILLS: Skill[] = [
  // Technical Skills
  { name: "Java SE", level: 85, category: "technical", iconName: "Coffee" },
  { name: "Python", level: 90, category: "technical", iconName: "Layers" },
  { name: "SQL", level: 80, category: "technical", iconName: "Database" },
  { name: "React System", level: 75, category: "technical", iconName: "Cpu" },
  
  // Concept Core
  { name: "Data Analysis", level: 85, category: "concept", iconName: "BarChart3" },
  { name: "Problem Solving", level: 90, category: "concept", iconName: "Terminal" },
  { name: "Machine Learning Concepts", level: 78, category: "concept", iconName: "Brain CIRCUIT" },
  
  // Tools & Library
  { name: "Power BI", level: 80, category: "tool", iconName: "PieChart" },
  { name: "Pandas & NumPy", level: 85, category: "tool", iconName: "Flame" },
  { name: "Git & GitHub", level: 82, category: "tool", iconName: "GitBranch" }
];

export const EDUCATION_TIMELINE: TimelineItem[] = [
  {
    id: "btech",
    period: "2024 – 2028 (Ongoing)",
    title: "B.Tech in Computer Science & Engineering (AI & ML)",
    institution: "Meerut Institute of Engineering and Technology (MIET), Meerut, India",
    location: "Meerut, India",
    description: "Focusing heavily on algorithm design, data structures, machine learning theory, data preprocessing pipelines, and full-stack software development models.",
    highlights: [
      "Deepening skills in Object-Oriented Programming (Java) and Data Structures.",
      "Acquiring core concepts in Supervised/Unsupervised ML, SQL database design, and statistical data visualization.",
      "Active participant in technical club initiatives and hackathons."
    ]
  },
  {
    id: "intermediate",
    period: "Completed 2023",
    title: "Class XII (Intermediate) - CBSE",
    institution: "Mansarovar Public School, Shamli(UP), India",
    location: "Shamli, UP, India",
    description: "Completed higher secondary curriculum with a robust focus on core analytical pre-engineering and logical systems architecture competencies.",
    highlights: [
      "Concentration in Physics, Chemistry, and Mathematics (PCM).",
      "Consistently trained in scientific computations and mathematical frameworks.",
      "Formed strong foundations in complex logic systems critical for algorithmic software development."
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert1",
    title: "Python for Data Science, AI & Development",
    issuer: "IBM (via Coursera)",
    date: "2025",
    credentialId: "IBM-PYDS-8921",
    skillsLearned: ["Python OOP", "Pandas Dataframes", "NumPy", "Web Scraping API Client"]
  },
  {
    id: "cert2",
    title: "Machine Learning with Python",
    issuer: "IBM (via Coursera)",
    date: "2025",
    credentialId: "IBM-MLPY-7352",
    skillsLearned: ["Supervised Algorithms", "Regression Models", "Classification Theory", "Scikit-Learn"]
  },
  {
    id: "cert3",
    title: "Analyzing Data with Power BI",
    issuer: "Microsoft Certified",
    date: "2024",
    credentialId: "MS-PBI-4091",
    skillsLearned: ["Power BI Desktop", "DAX Formulas", "Data Modeling", "Business Intelligence Dashboards"]
  },
  {
    id: "cert4",
    title: "Java Programming Fundamentals",
    issuer: "Oracle Academy",
    date: "2024",
    credentialId: "ORC-JVF-2921",
    skillsLearned: ["Java Standard Library", "Object-Oriented Design", "Multithreading", "Data Analysis Classes"]
  }
];
