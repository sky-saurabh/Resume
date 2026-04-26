const projects = [
  {
    title: "POS & Inventory Management System - Babuji Chaay",
    description:
      "Developed a complete POS and inventory management system to streamline billing and stock operations. Implemented real-time billing, product management, and inventory tracking. Integrated Supabase for database management and Google OAuth for secure authentication.",
    tech: ["React", "Tailwind", "Supabase", "OAuth"],
    repo: "https://github.com/sky-saurabh/Babuji-chaay.git",
  },
  {
    title: "Babuji Chaay Website",
    description:
      "Designed and developed a responsive website with a clean interface and smooth user experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/sky-saurabh/babuji-chaay-website.git",
  },
];

function Projects() {
  return (
    <div>
      <h2 className="section-title">Projects</h2>

      <div className="space-y-4">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="project-card group">
              <h3 className="font-semibold text-slate-900 transition group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-200">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="rounded-full bg-cyan-100 px-2.5 py-1 text-xs font-medium text-cyan-800 dark:bg-cyan-400/10 dark:text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Projects;
