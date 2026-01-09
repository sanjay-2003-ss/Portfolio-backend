// controllers/projectsController.js

const projects = [
  {
    title: "Weather App",
    description: "A responsive weather application using React.js with real-time weather updates powered by OpenWeatherMap API.",
    color: "bg-gradient-to-r from-blue-500 to-cyan-500",
    featured: true,
    githubUrl: "https://github.com/sanjay-2003-ss/weather-app",
    highlights: [
      "Optimized API integration reducing data fetch time by 30%",
      "Implemented efficient search with state management",
      "Real-time weather updates with enhanced accuracy"
    ],
    technologies: ["React.js", "Axios", "Tailwind CSS", "OpenWeatherMap API"],
    date: "Oct 2025"
  },
  {
    title: "Bulk Mail Application",
    description: "A MERN stack email automation system with secure authentication and real-time message tracking capabilities.",
    color: "bg-gradient-to-r from-purple-500 to-pink-500",
    featured: true,
    githubUrl: "https://github.com/sanjay-2003-ss/bulk-mail-app",
    highlights: [
      "Reduced development time by 45% with modular React components",
      "Increased bulk mail processing efficiency by 60%",
      "Improved logging accuracy by 40% with RESTful APIs"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "Firebase Auth", "Tailwind CSS"],
    date: "Oct 2025"
  },
  {
    title: "Task Management App",
    description: "A productivity management system built with React.js and Firebase Firestore for efficient task tracking and organization.",
    color: "bg-gradient-to-r from-green-500 to-teal-500",
    githubUrl: "https://github.com/sanjay-2003-ss/task-manager",
    highlights: [
      "30% improvement in user engagement metrics",
      "Optimized UI flow and state management",
      "Enhanced task completion efficiency with real-time sync"
    ],
    technologies: ["React.js", "Firebase Firestore", "Tailwind CSS"],
    date: "Sep 2025"
  }
];

// GET /api/projects - Get all projects
export const getProjects = (req, res) => {
  try {
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ 
      message: "Error fetching projects", 
      error: error.message 
    });
  }
};

// GET /api/projects/:id - Get single project by ID
export const getProjectById = (req, res) => {
  try {
    const projectId = req.params.id.toLowerCase().replace(/\s+/g, '-');
    const project = projects.find(p => 
      p.title.toLowerCase().replace(/\s+/g, '-') === projectId
    );
    
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    
    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ 
      message: "Error fetching project", 
      error: error.message 
    });
  }
};