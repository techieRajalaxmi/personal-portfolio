// Mock data for portfolio platform - Replace with real API calls later

export const mockUser = {
  id: 1,
  fullName: "John Anderson",
  username: "johndev",
  email: "john.anderson@portfolio.com",
  bio: "Full-Stack Developer specializing in enterprise applications and modern web technologies. Passionate about creating scalable, maintainable solutions.",
  profileImageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
  contactNumber: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  age: 28,
  resumeUrl: "/resume.pdf"
};

export const mockProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration, inventory management, and real-time order tracking. Built for scalability and performance.",
    thumbnailUrl: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    liveDemoUrl: "https://demo-ecommerce.example.com",
    sourceCodeUrl: "https://github.com/example/ecommerce",
    clientId: 1,
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Redis"],
    category: "Web Application",
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    title: "Healthcare Management System",
    description: "Comprehensive patient management system with appointment scheduling, medical records, and telemedicine capabilities.",
    thumbnailUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    liveDemoUrl: "https://demo-healthcare.example.com",
    sourceCodeUrl: "https://github.com/example/healthcare",
    clientId: 2,
    technologies: ["Angular", "Spring Boot", "MySQL", "WebRTC", "Docker"],
    category: "Enterprise Application",
    createdAt: "2023-11-20"
  },
  {
    id: 3,
    title: "Real-Time Analytics Dashboard",
    description: "High-performance analytics platform processing millions of events per day with real-time visualization and alerts.",
    thumbnailUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    liveDemoUrl: "https://demo-analytics.example.com",
    sourceCodeUrl: "https://github.com/example/analytics",
    clientId: 3,
    technologies: ["React", "Python", "Apache Kafka", "MongoDB", "D3.js"],
    category: "Data Analytics",
    createdAt: "2024-03-10"
  },
  {
    id: 4,
    title: "AI Content Generator",
    description: "AI-powered content creation tool using advanced NLP models for generating marketing copy, blog posts, and social media content.",
    thumbnailUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    liveDemoUrl: "https://demo-ai-content.example.com",
    sourceCodeUrl: "https://github.com/example/ai-content",
    clientId: 4,
    technologies: ["React", "FastAPI", "OpenAI API", "Redis", "PostgreSQL"],
    category: "AI/ML Application",
    createdAt: "2024-05-22"
  },
  {
    id: 5,
    title: "Project Management Tool",
    description: "Collaborative project management platform with Kanban boards, Gantt charts, time tracking, and team collaboration features.",
    thumbnailUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    liveDemoUrl: "https://demo-pm.example.com",
    sourceCodeUrl: "https://github.com/example/pm-tool",
    clientId: 1,
    technologies: ["Vue.js", "Node.js", "MongoDB", "Socket.io", "AWS"],
    category: "Productivity Tool",
    createdAt: "2023-09-15"
  },
  {
    id: 6,
    title: "Cryptocurrency Trading Bot",
    description: "Automated trading bot with machine learning algorithms for market analysis and trade execution across multiple exchanges.",
    thumbnailUrl: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80",
    liveDemoUrl: "https://demo-crypto-bot.example.com",
    sourceCodeUrl: "https://github.com/example/crypto-bot",
    clientId: null,
    technologies: ["Python", "TensorFlow", "Redis", "WebSocket", "Docker"],
    category: "FinTech",
    createdAt: "2024-02-28"
  }
];

export const mockClients = [
  {
    id: 1,
    name: "Google",
    logoUrl: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png",
    websiteUrl: "https://www.google.com",
    description: "Technology giant specializing in Internet-related services and products",
    industry: "Technology",
    projectCount: 2
  },
  {
    id: 2,
    name: "Amazon",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    websiteUrl: "https://www.amazon.com",
    description: "E-commerce and cloud computing company",
    industry: "E-Commerce",
    projectCount: 1
  },
  {
    id: 3,
    name: "Microsoft",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    websiteUrl: "https://www.microsoft.com",
    description: "Multinational technology corporation",
    industry: "Technology",
    projectCount: 1
  },
  {
    id: 4,
    name: "OpenAI",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    websiteUrl: "https://www.openai.com",
    description: "AI research and deployment company",
    industry: "Artificial Intelligence",
    projectCount: 1
  }
];

export const mockSkills = [
  { id: 1, name: "Java", category: "Backend", proficiencyLevel: 95, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { id: 2, name: "Spring Boot", category: "Backend", proficiencyLevel: 92, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
  { id: 3, name: "React", category: "Frontend", proficiencyLevel: 90, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { id: 4, name: "Angular", category: "Frontend", proficiencyLevel: 85, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg" },
  { id: 5, name: "Node.js", category: "Backend", proficiencyLevel: 88, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { id: 6, name: "Python", category: "Backend", proficiencyLevel: 87, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { id: 7, name: "MySQL", category: "Database", proficiencyLevel: 90, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { id: 8, name: "PostgreSQL", category: "Database", proficiencyLevel: 88, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { id: 9, name: "MongoDB", category: "Database", proficiencyLevel: 85, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { id: 10, name: "Docker", category: "DevOps", proficiencyLevel: 86, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { id: 11, name: "Kubernetes", category: "DevOps", proficiencyLevel: 80, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
  { id: 12, name: "AWS", category: "Cloud", proficiencyLevel: 84, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg" },
  { id: 13, name: "TypeScript", category: "Frontend", proficiencyLevel: 89, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { id: 14, name: "GraphQL", category: "Backend", proficiencyLevel: 82, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
  { id: 15, name: "Redis", category: "Database", proficiencyLevel: 83, iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" }
];

export const mockEmployment = [
  {
    id: 1,
    companyName: "Tech Innovations Inc.",
    jobRole: "Senior Full-Stack Developer",
    startDate: "2022-06-01",
    endDate: null,
    isCurrent: true,
    description: "Leading development of enterprise applications using modern tech stack. Architected microservices infrastructure serving 1M+ users.",
    responsibilities: [
      "Design and implement scalable microservices architecture",
      "Lead team of 5 developers in agile development cycles",
      "Optimize application performance reducing load time by 60%",
      "Implement CI/CD pipelines using Jenkins and Docker"
    ]
  },
  {
    id: 2,
    companyName: "Digital Solutions Corp",
    jobRole: "Full-Stack Developer",
    startDate: "2020-03-15",
    endDate: "2022-05-31",
    isCurrent: false,
    description: "Developed and maintained multiple client-facing web applications. Collaborated with cross-functional teams to deliver high-quality solutions.",
    responsibilities: [
      "Built responsive web applications using React and Node.js",
      "Integrated third-party APIs and payment gateways",
      "Conducted code reviews and mentored junior developers",
      "Reduced bug reports by 40% through comprehensive testing"
    ]
  },
  {
    id: 3,
    companyName: "StartupHub Labs",
    jobRole: "Junior Software Engineer",
    startDate: "2019-01-10",
    endDate: "2020-03-10",
    isCurrent: false,
    description: "Started career working on innovative startup projects. Gained expertise in full-stack development and agile methodologies.",
    responsibilities: [
      "Developed features for SaaS platform using Vue.js and Python",
      "Collaborated with product team to define requirements",
      "Wrote unit and integration tests achieving 85% coverage",
      "Participated in daily standups and sprint planning"
    ]
  }
];

export const mockChatMessages = [
  {
    id: 1,
    messageContent: "Hello! How can I help you today?",
    senderType: "AI",
    timestamp: "2024-07-15T10:00:00",
    isRead: true
  },
  {
    id: 2,
    messageContent: "Can you tell me about your experience with React?",
    senderType: "USER",
    timestamp: "2024-07-15T10:01:30",
    isRead: true
  },
  {
    id: 3,
    messageContent: "I have extensive experience with React, having worked on multiple enterprise-level applications. I specialize in performance optimization, state management with Redux, and building reusable component libraries.",
    senderType: "AI",
    timestamp: "2024-07-15T10:01:45",
    isRead: true
  }
];

export const mockAnalytics = {
  apiUsage: {
    totalRequests: 125847,
    successRate: 98.5,
    errorCount: 1888,
    avgResponseTime: 145,
    trends: [
      { date: "2024-07-01", requests: 4200, success: 4150, errors: 50 },
      { date: "2024-07-02", requests: 4500, success: 4440, errors: 60 },
      { date: "2024-07-03", requests: 4100, success: 4050, errors: 50 },
      { date: "2024-07-04", requests: 3800, success: 3750, errors: 50 },
      { date: "2024-07-05", requests: 5200, success: 5120, errors: 80 },
      { date: "2024-07-06", requests: 5100, success: 5030, errors: 70 },
      { date: "2024-07-07", requests: 4900, success: 4830, errors: 70 }
    ]
  },
  requestBreakdown: [
    { method: "GET", count: 75508, percentage: 60 },
    { method: "POST", count: 31461, percentage: 25 },
    { method: "PUT", count: 12584, percentage: 10 },
    { method: "DELETE", count: 3769, percentage: 3 },
    { method: "Auth", count: 2525, percentage: 2 }
  ],
  responseTimes: [
    { endpoint: "/api/projects", avgTime: 120, requests: 25000 },
    { endpoint: "/api/skills", avgTime: 85, requests: 18000 },
    { endpoint: "/api/employment", avgTime: 95, requests: 15000 },
    { endpoint: "/api/clients", avgTime: 78, requests: 12000 },
    { endpoint: "/api/auth/login", avgTime: 210, requests: 8000 }
  ],
  recentErrors: [
    { id: 1, timestamp: "2024-07-15T09:45:22", endpoint: "/api/projects/123", errorCode: 404, message: "Project not found" },
    { id: 2, timestamp: "2024-07-15T09:32:15", endpoint: "/api/skills", errorCode: 500, message: "Database connection timeout" },
    { id: 3, timestamp: "2024-07-15T09:15:48", endpoint: "/api/auth/login", errorCode: 401, message: "Invalid credentials" },
    { id: 4, timestamp: "2024-07-15T08:58:33", endpoint: "/api/employment/45", errorCode: 403, message: "Unauthorized access" },
    { id: 5, timestamp: "2024-07-15T08:42:11", endpoint: "/api/clients", errorCode: 429, message: "Rate limit exceeded" }
  ],
  topEndpoints: [
    { endpoint: "/api/projects", requests: 25000, avgResponseTime: 120 },
    { endpoint: "/api/skills", requests: 18000, avgResponseTime: 85 },
    { endpoint: "/api/employment", requests: 15000, avgResponseTime: 95 },
    { endpoint: "/api/clients", requests: 12000, avgResponseTime: 78 },
    { endpoint: "/api/chat/messages", requests: 10000, avgResponseTime: 165 }
  ]
};

export const mockSkillTrends = [
  { month: "Jan", Java: 85, React: 78, Python: 65, Docker: 55 },
  { month: "Feb", Java: 87, React: 82, Python: 70, Docker: 60 },
  { month: "Mar", Java: 90, React: 85, Python: 75, Docker: 65 },
  { month: "Apr", Java: 92, React: 88, Python: 78, Docker: 70 },
  { month: "May", Java: 93, React: 89, Python: 82, Docker: 75 },
  { month: "Jun", Java: 95, React: 90, Python: 85, Docker: 80 },
  { month: "Jul", Java: 95, React: 90, Python: 87, Docker: 86 }
];

export const mockCertifications = [
  {
    id: 1,
    name: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023-08-15",
    credentialUrl: "#"
  },
  {
    id: 2,
    name: "Oracle Certified Professional, Java SE 11 Developer",
    issuer: "Oracle",
    date: "2023-03-22",
    credentialUrl: "#"
  },
  {
    id: 3,
    name: "Certified Kubernetes Administrator",
    issuer: "Cloud Native Computing Foundation",
    date: "2024-01-10",
    credentialUrl: "#"
  },
  {
    id: 4,
    name: "Professional Scrum Master I",
    issuer: "Scrum.org",
    date: "2022-11-05",
    credentialUrl: "#"
  }
];
