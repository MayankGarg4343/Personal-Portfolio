export const personalInfo = {
  name: "Mayank Garg",
  title: "Full Stack Developer (MERN)",
  tagline: "Building scalable and modern web experiences",
  email: "mayankgarg4343@gmail.com",
  phone: "+91-9354990111",
  location: "Delhi, India",
  avatar: "/assets/avatar.jpg",
  resume: "/assets/resume.pdf"
};

export const socialLinks = [
  { name: "GitHub", icon: "Github", url: "https://github.com/MayankGarg4343", color: "hover:text-white" },
  { name: "LinkedIn", icon: "Linkedin", url: "https://linkedin.com/in/mayankgarg43", color: "hover:text-blue-400" },
  { name: "Email", icon: "Mail", url: "mailto:mayankgarg4343@gmail.com", color: "hover:text-red-400" }
];

export const navigationItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" }
];

export const roles = [
  "Backend-Focused Full Stack Developer",
  "Building Scalable Web Applications", 
  "MERN Stack Developer & Problem Solver",
  "Backend Systems Enthusiast"
];

export const aboutContent = {
  description: "Backend-focused Computer Science student with strong foundations in Data Structures, Object-Oriented Programming, database systems, and scalable backend architecture. Experienced in designing RESTful APIs, implementing secure authentication, optimizing database queries, and building responsive full stack applications using MERN stack.",
  personality: "I'm passionate about solving complex backend challenges and creating efficient, scalable solutions. My approach combines technical expertise with creative problem-solving to deliver robust applications that meet real-world needs. I thrive in collaborative environments and continuously seek to expand my knowledge of emerging technologies and best practices.",
  highlights: [
    "Strong foundation in Data Structures & Algorithms",
    "Expertise in MERN stack development",
    "Experience with RESTful API design and implementation",
    "Proficient in database optimization and schema design",
    "Skilled in authentication and security implementation"
  ]
};

export const skillsCategories = {
  programming: {
    title: "Programming",
    icon: "Code",
    skills: [
      { name: "Java", level: 85, color: "bg-red-600" },
      { name: "C", level: 80, color: "bg-blue-600" },
      { name: "C++", level: 75, color: "bg-purple-600" }
    ]
  },
  frontend: {
    title: "Frontend",
    icon: "Monitor",
    skills: [
      { name: "JavaScript", level: 90, color: "bg-yellow-500" },
      { name: "React.js", level: 85, color: "bg-cyan-500" },
      { name: "HTML", level: 95, color: "bg-orange-500" },
      { name: "CSS", level: 90, color: "bg-blue-500" },
      { name: "Tailwind CSS", level: 85, color: "bg-teal-500" },
      { name: "Bootstrap", level: 80, color: "bg-purple-500" }
    ]
  },
  backend: {
    title: "Backend",
    icon: "Server",
    skills: [
      { name: "Node.js", level: 90, color: "bg-green-600" },
      { name: "Express.js", level: 85, color: "bg-gray-700" },
      { name: "REST APIs", level: 95, color: "bg-blue-500" },
      { name: "MVC Architecture", level: 80, color: "bg-indigo-500" },
      { name: "JWT Authentication", level: 85, color: "bg-purple-600" },
      { name: "HTTP", level: 90, color: "bg-pink-500" },
      { name: "JSON", level: 95, color: "bg-gray-600" }
    ]
  },
  databases: {
    title: "Databases",
    icon: "Database",
    skills: [
      { name: "MongoDB", level: 85, color: "bg-green-500" },
      { name: "PostgreSQL", level: 75, color: "bg-blue-700" },
      { name: "MySQL", level: 80, color: "bg-orange-600" },
      { name: "Schema Design", level: 85, color: "bg-purple-500" },
      { name: "Query Optimization", level: 75, color: "bg-red-500" },
      { name: "Indexing", level: 70, color: "bg-indigo-500" }
    ]
  },
  dsa: {
    title: "Data Structures & Algorithms",
    icon: "Brain",
    skills: [
      { name: "Arrays", level: 90, color: "bg-blue-500" },
      { name: "Strings", level: 85, color: "bg-green-500" },
      { name: "Recursion", level: 80, color: "bg-purple-500" },
      { name: "Binary Search", level: 85, color: "bg-red-500" },
      { name: "Trees", level: 75, color: "bg-orange-500" },
      { name: "Sliding Window", level: 80, color: "bg-cyan-500" }
    ]
  },
  tools: {
    title: "Systems & Tools",
    icon: "Wrench",
    skills: [
      { name: "Linux/UNIX", level: 80, color: "bg-gray-700" },
      { name: "Shell Scripting", level: 75, color: "bg-green-700" },
      { name: "Git", level: 90, color: "bg-orange-600" },
      { name: "GitHub", level: 85, color: "bg-gray-800" },
      { name: "Postman", level: 85, color: "bg-orange-500" }
    ]
  }
};

export const projects = [
  {
    id: 1,
    title: "SmartMessManager",
    description: "Developed a MERN-based mess management system to streamline hostel meal tracking and reduce manual processes. Built RESTful APIs for student registration, meal management, and administrative operations. Designed a responsive dashboard UI for students and administrators. Used MongoDB for scalable data storage and efficient management.",
    image: "/assets/smartmessmanager.jpg",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    githubUrl: "https://github.com/MayankGarg4343/SmartMessManager",
    liveUrl: "https://smartmessmanager-demo.vercel.app",
    featured: true
  },
  {
    id: 2,
    title: "Streamo – Real-Time Chat Application",
    description: "Built a real-time chat platform for instant user communication. Implemented real-time messaging functionality using Stream API. Added JWT authentication for secure login and protected routes. Managed conversations and user data using MongoDB.",
    image: "/assets/streamo.jpg",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Stream API"],
    githubUrl: "https://github.com/MayankGarg4343/Streamo",
    liveUrl: "https://streamo-chat.vercel.app",
    featured: true
  }
];

export const experience = [
  {
    id: 1,
    title: "Team Member",
    company: "Google Developer Group (GDG)",
    location: "Chitkara University",
    period: "Jan 2024 – Present",
    description: "Active team member contributing to technical community development and knowledge sharing initiatives.",
    achievements: [
      "Conducted technical sessions for 150+ students on programming fundamentals and backend architecture",
      "Collaborated with teams to create workshop content on Git, debugging workflows, and API development",
      "Solved live technical issues using systematic debugging and troubleshooting methods"
    ]
  }
];

export const achievements = [
  {
    id: 1,
    title: "Smart India Hackathon 2024",
    organization: "Government of India",
    description: "Selected among Top 50 University Teams",
    icon: "🏆",
    color: "bg-gradient-to-r from-yellow-500 to-orange-500",
    year: "2024"
  },
  {
    id: 2,
    title: "Frontend Development Competition",
    organization: "Chitkara University",
    description: "2nd Place Winner",
    icon: "🥈",
    color: "bg-gradient-to-r from-gray-400 to-gray-600",
    year: "2024"
  },
  {
    id: 3,
    title: "Letter of Competency",
    organization: "MyCaptain",
    description: "Full Stack Web Development Program",
    icon: "📜",
    color: "bg-gradient-to-r from-blue-500 to-purple-500",
    year: "2024"
  },
  {
    id: 4,
    title: "C and C++ Certification",
    organization: "Hartron Skill Center",
    description: "Professional Certification",
    icon: "🎓",
    color: "bg-gradient-to-r from-green-500 to-teal-500",
    year: "2023"
  }
];

export const education = [
  {
    id: 1,
    degree: "B.E. Computer Science",
    institution: "Chitkara University",
    location: "Punjab, India",
    period: "2023 – 2027",
    description: "Bachelor of Engineering in Computer Science with focus on software development and system design.",
    achievements: [
      "CGPA: 9.08/10",
      "Dean's List for academic excellence",
      "Active participant in coding competitions"
    ]
  },
  {
    id: 2,
    degree: "Class XII",
    institution: "DAV Sr. Sec. Public School",
    location: "Delhi, India",
    period: "2021 – 2022",
    description: "Senior Secondary Education with focus on Science and Mathematics.",
    achievements: [
      "Percentage: 80.8%",
      "Computer Science Topper"
    ]
  },
  {
    id: 3,
    degree: "Class X",
    institution: "Kohinoor International Academy",
    location: "Delhi, India",
    period: "2019 – 2020",
    description: "Secondary Education with strong foundation in all subjects.",
    achievements: [
      "Percentage: 88.4%",
      "Mathematics Excellence Award"
    ]
  }
];

export const contactInfo = {
  email: "mayankgarg4343@gmail.com",
  phone: "+91-9354990111",
  location: "Delhi, India",
  availability: "Open for opportunities",
  formFields: [
    { name: "name", label: "Name", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "subject", label: "Subject", type: "text", required: true },
    { name: "message", label: "Message", type: "textarea", required: true }
  ]
};
