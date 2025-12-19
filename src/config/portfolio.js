// Portfolio Configuration File
// Modify this file to customize your portfolio with your own information

export const portfolioConfig = {
  // Personal Information
  personal: {
    name: "Your Name",
    title: "Full Stack Developer",
    tagline: "Building digital experiences that make a difference",
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    location: "Delhi, India",
    bio: "Passionate developer with expertise in creating modern web applications. I love turning complex problems into simple, beautiful, and intuitive solutions.",
  },

  // Social Links
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://twitter.com/yourusername",
    instagram: "https://instagram.com/yourusername",
    portfolio: "https://yourportfolio.com",
  },

  // Navigation Menu Items
  navigation: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ],

  // Skills
  skills: [
    {
      category: "Frontend",
      items: ["React", "Vue.js", "TypeScript", "Tailwind CSS", "Next.js"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Python", "Express", "Django", "PostgreSQL"],
    },
    {
      category: "Tools & Others",
      items: ["Git", "Docker", "AWS", "Jest", "CI/CD"],
    },
  ],

  // Projects
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with payment integration, inventory management, and analytics dashboard.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project",
      featured: true,
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management tool with real-time updates and team features.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
      tags: ["Vue.js", "Firebase", "Tailwind"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project",
      featured: true,
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "A modern, responsive portfolio template built with React and Tailwind CSS.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      tags: ["React", "Tailwind CSS", "Vite"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com/yourusername/project",
      featured: false,
    },
  ],

  // Experience
  experience: [
    {
      id: 1,
      company: "Tech Company",
      position: "Senior Frontend Developer",
      period: "2022 - Present",
      description: "Leading frontend development for enterprise applications using React and TypeScript.",
    },
    {
      id: 2,
      company: "Startup Inc",
      position: "Full Stack Developer",
      period: "2020 - 2022",
      description: "Developed and maintained multiple web applications using MERN stack.",
    },
    {
      id: 3,
      company: "Digital Agency",
      position: "Junior Developer",
      period: "2018 - 2020",
      description: "Created responsive websites and web applications for various clients.",
    },
  ],

  // Testimonials
  testimonials: [
    {
      id: 1,
      name: "John Doe",
      position: "CEO at Tech Company",
      content: "An exceptional developer who consistently delivers high-quality work. Their attention to detail and problem-solving skills are outstanding.",
      avatar: "https://ui-avatars.com/api/?name=John+Doe&size=80",
    },
    {
      id: 2,
      name: "Jane Smith",
      position: "Product Manager",
      content: "Working with them was a pleasure. They brought creative solutions to complex problems and communicated effectively throughout the project.",
      avatar: "https://ui-avatars.com/api/?name=Jane+Smith&size=80",
    },
  ],
};
