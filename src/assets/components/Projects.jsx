/** @format */

import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "ITAMS — Time & Attendance System",
    description:
      "Full-stack attendance system that auto-generates DTRs from biometric logs — calculating late, undertime, and overtime across multiple work schedules, with role-based approval workflows and exception handling.",
    technologies: [
      { name: "Laravel ", icon: "codeigniter" },
      { name: "React", icon: "react" },
      { name: "MySQL", icon: "mysql" },
      { name: "REST API", icon: "api" },
    ],
    link: "/projects/time-attendance",
  },
  {
    title: "Vehicle Trip Ticketing System",
    description: "A system designed around real-world workflows.",
    technologies: [
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "API", icon: "api" },
    ],
    link: "/projects/vehicle-trip-ticketing",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 dark:bg-gray-950 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="border-b border-amber-500 pb-3">
          <p className="font-inter text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <span>&lt;</span>{" "}
            <span className="text-amber-500">FEATURE WORK</span>{" "}
            <span>/&gt;</span>
          </p>

          <h2 className="mt-3 mb-6 font-outfit text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl">
            Selected Projects
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
