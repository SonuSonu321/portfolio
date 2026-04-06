export const personal = {
  name: "Sonu Sah",
  role: "Full Stack Developer",
  tagline: "MERN Stack Developer | Java & Spring Boot Developer",
  bio: "Full Stack Developer with professional internship experience in Java (Spring Boot) and a proven track record of engineering high-integrity MERN stack applications. Expert in architecting secure, scalable systems using RBAC, JWT authentication, and RESTful APIs.",
  email: "sonusah702@gmail.com",
  phone: "+91-7746953165",
  github: "https://github.com/SonuSonu321",
  linkedin: "https://www.linkedin.com/in/sonu-sah-4ba092247",
};

export const skills = {
  Languages: ["Java", "JavaScript (ES6+)", "Python", "SQL"],
  Frontend: ["React.js", "HTML5", "CSS3", "Bootstrap", "Responsive Design"],
  Backend: ["Spring Boot", "Spring Security", "Node.js", "Express.js", "RESTful APIs", "JWT Auth"],
  Databases: ["MySQL", "MongoDB", "MongoDB Atlas"],
  "Tools & Platforms": ["Git", "GitHub", "Postman", "Render", "Netlify", "VS Code"],
  "Core Competencies": ["DSA", "OOP", "RBAC", "API Integration", "Agile Development"],
};

export const projects = [
  {
    title: "Food Delivery System",
    type: "Full Stack Web Application",
    tech: ["Java", "Spring Boot", "Spring Security", "JWT", "React (Vite)", "MySQL"],
    github: "https://github.com/SonuSonu321/food-delivery-system",
    live: null,
    emoji: "🍔",
    gradient: "from-orange-500/20 to-red-500/20",
    points: [
      "Engineered a scalable full-stack ecosystem using Spring Boot and React, implementing RBAC to manage distinct workflows for Admin and Customer personas.",
      "Boosted API performance by 30% through MySQL indexing and query optimization, ensuring low-latency retrieval for real-time menu and order management.",
      "Architected a secure 10+ endpoint REST API suite utilizing JWT authentication to facilitate seamless communication between frontend and backend services.",
    ],
  },
  {
    title: "Admission Management System",
    type: "Full Stack Web Application",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "RBAC", "REST APIs"],
    github: "https://github.com/SonuSonu321/admission-management",
    live: "https://admission-management-rho.vercel.app",
    emoji: "🎓",
    gradient: "from-indigo-500/20 to-purple-500/20",
    points: [
      "Streamlined the student lifecycle for three user roles, reducing manual processing time through automated registration and multi-stage approval workflows.",
      "Eliminated seat overbooking and data conflicts by architecting transactional logic that guaranteed 100% accuracy in quota-based allocations.",
      "Secured institutional data and improved completion rates by implementing a multi-tier RBAC framework and a validation-centric UI.",
    ],
  },
  {
    title: "Finance Dashboard",
    type: "Full Stack Web Application",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Chart.js", "Tailwind CSS"],
    github: "https://github.com/SonuSonu321/finance-dashboard",
    live: "https://finance-dashboard-swart-gamma.vercel.app",
    emoji: "💰",
    gradient: "from-yellow-500/20 to-green-500/20",
    points: [
      "Built an interactive finance dashboard with real-time data visualization using Chart.js for tracking income, expenses, and savings.",
      "Implemented secure user authentication with JWT and role-based access to protect sensitive financial data.",
      "Designed a clean, responsive UI with dynamic charts and summary cards for an intuitive financial overview.",
    ],
  },
];

export const experience = [
  {
    role: "Software Development Intern",
    company: "KodNest",
    location: "BTM Layout, Bengaluru",
    period: "May 2025 – February 2026",
    color: "indigo",
    points: [
      "Accelerated backend development by engineering RESTful APIs with Java and Spring Boot, integrating custom validation and exception handling to ensure high system reliability.",
      "Strengthened application security by implementing JWT authentication and Spring Security protocols, protecting sensitive user data against unauthorized access.",
      "Optimized full-stack integration by bridging React.js components with Spring Boot services, reducing data-load latency and improving overall application responsiveness.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Technology in Computer Science & Engineering",
    school: "All Saints' College of Technology, Bhopal (M.P.)",
    period: "2021 – 2024",
    score: "CGPA: 7.9/10",
    color: "indigo",
  },
  {
    degree: "Diploma in Electrical Engineering",
    school: "S. V. Polytechnic College, Bhopal",
    period: "2018 – 2021",
    score: "Percentage: 70%",
    color: "purple",
  },
];
