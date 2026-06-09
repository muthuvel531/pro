
import { useState } from "react";
import { ExternalLink, X, Tag } from "lucide-react";

// const CATEGORIES = [
//   "All",
//   "Web Sites",
//   "Web Apps",
//   "UI Design",
//   "3D Models",
// ];

interface Project {
  title: string;
  category: string;
  tech: string[];
  description: string;
  details: string;
  gradient: string;
  href?: string;
}

const PROJECTS_DATA: Project[] = [
  {
  title: "HOMEY",
  category: "Web Sites",
  tech: ["React.js", "JavaScript", "Firebase", "HTML", "CSS"],
  description:
    "A modern real estate and property management platform built with React and Firebase.",
  details:
    "HOMEY is a fully responsive web application developed using React.js and Firebase. It features secure authentication, real-time database integration, property listings, user dashboards, and a modern UI. The application is deployed on a custom GoDaddy domain and optimized for desktop, tablet, and mobile devices.",
  gradient: "from-yellow-500 to-orange-700",
  href: "https://url.umahomey.in"
},
  {
    title: "College Website",
    category: "Web Sites",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "A responsive website for a local college only phone.",
    details:
      "This project is a fully responsive website for a local college, featuring a modern design and easy navigation.",
    gradient: "from-yellow-500 to-orange-900",
    href: " https://muthuvel531.github.io/college/",
  },

  {
    title: "Building Management System",
    category: "Web Sites",
    tech: ["HTML", "CSS", "JavaScript"],
    description:
      "A responsive website for managing building operations.",
    details:
      "This project is a fully responsive website for managing building operations, featuring a modern design and easy navigation.",
    gradient: "from-yellow-500 to-orange-800",
    href: " https://muthuvel531.github.io/Building-Management-System/",
  },

 {
  title: "SPORTS MANAGEMENT SYSTEM",
  category: "Web Sites",
  tech: [
    "HTML",
    "CSS",
    "JavaScript",
    "Firebase"
  ],
  description:
    "A complete platform for managing sports events, teams, and tournaments.",
  details:
    "Sports Management System is a modern web application that streamlines sports administration through player registration, team management, tournament scheduling, match result tracking, and leaderboard generation. Built with JavaScript and Firebase, the platform offers real-time updates, secure data management, and a responsive user experience across desktop and mobile devices.",
  gradient: "from-blue-500 to-indigo-800",
   href: "https://muthuvel531.github.io/player/",
   
},

  {
    title: "TASK MANAGER",
    category: "Web Apps",
    tech: ["React.js", "Node.js", "MongoDB"],
    description:
      "A simple task management application.",
    details:
      "A fully responsive task manager built with React.js and Node.js, featuring user authentication, task creation, editing, and deletion functionalities.",
    gradient: "from-green-500 to-teal-800",
    href: "https://muthuvel531.github.io/TASK-/"
  },

  
];

export default function PortfolioGrid() {
  // const [activeCategory, setActiveCategory] = useState("All");
  const activeCategory = "All";
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeCategory === "All") return true;
    return project.category === activeCategory;
  });

  return (
    <section
      id="portfolio-grid"
      className="py-24 bg-neutral-950 text-white border-t border-neutral-900"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-orange-500 text-xs font-bold uppercase tracking-widest bg-orange-500/10 px-3 py-1 rounded-full">
            Showcase
          </span>

          <h2
            className="text-4xl sm:text-5xl font-black mt-4 uppercase"
            style={{ fontFamily: "'Anton', sans-serif" }}
          >
            More Creative{" "}
            <span className="text-orange-500">Works</span>
          </h2>
{/* 
          <p className="text-neutral-400 max-w-xl mx-auto mt-4">
            Filter and browse some of my additional software
            projects, websites, 3D models and UI designs.
          </p> */}
        </div>

        {/* Category Buttons */}
        {/* <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                activeCategory === category
                  ? "bg-orange-500 text-white"
                  : "bg-neutral-900 text-neutral-400 border border-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div> */}

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={index}
              onClick={() => setSelectedProject(project)}
              className="group bg-neutral-900 rounded-2xl overflow-hidden border border-white/5 hover:border-white/20 cursor-pointer transition-all"
            >
              {/* Gradient Preview */}
              <div
                className={`h-48 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center`}
              >
                <h3
                  className="text-2xl uppercase font-black text-center px-4"
                  style={{ fontFamily: "'Anton', sans-serif" }}
                >
                  {project.title}
                </h3>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition">
                  <ExternalLink size={18} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-[10px] font-bold uppercase text-orange-500 bg-orange-500/10 px-2 py-1 rounded">
                  {project.category}
                </span>

                <h3 className="text-lg font-bold mt-3 uppercase group-hover:text-orange-500">
                  {project.title}
                </h3>

                <p className="text-neutral-400 text-sm mt-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-neutral-950 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />

          <div className="relative z-10 bg-neutral-900 rounded-2xl overflow-hidden max-w-lg w-full border border-white/10">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-20"
            >
              <X size={20} />
            </button>

            <div
              className={`h-40 bg-gradient-to-br ${selectedProject.gradient} flex items-end p-6`}
            >
              <h2
                className="text-3xl font-black uppercase"
                style={{ fontFamily: "'Anton', sans-serif" }}
              >
                {selectedProject.title}
              </h2>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 text-orange-400 text-sm mb-4">
                <Tag size={14} />
                {selectedProject.category}
              </div>

              <p className="text-neutral-300 leading-relaxed">
                {selectedProject.details}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {selectedProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-white/5 rounded text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between items-center mt-8">
                {selectedProject.href && (
                  <a
                    href={selectedProject.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2 bg-orange-500 hover:bg-orange-600 rounded-full text-sm font-bold flex items-center gap-2"
                  >
                    <ExternalLink size={14} />
                    View Project
                  </a>
                )}

                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 bg-white text-black rounded-full font-bold hover:bg-orange-500 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}