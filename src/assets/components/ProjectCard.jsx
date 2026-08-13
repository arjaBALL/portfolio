import Icon from "./Icons";

const ProjectCard = ({ title, description, technologies = [], link }) => {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5">
      <p className="mb-1 text-xs font-thin text-amber-500 drop-shadow-[0_0_6px_rgba(245,158,11,0.5)]">
        [01]
      </p>

      <h3 className="font-outfit text-xl font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </h3>

      <p className="mt-3 font-inter text-xs font-extralight text-gray-500 dark:text-gray-400">
        Full-Stack Web Developer · July 2025 → Present
      </p>

      <p className="mt-3 font-inter text-sm leading-6 text-gray-600 dark:text-gray-400">
        {description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology.name}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300">
            <Icon name={technology.icon} className="h-4 w-4" />
            {technology.name}
          </span>
        ))}
      </div>

      {link && (
        <div className="mt-auto pt-6">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 font-inter text-sm font-medium text-white transition-colors hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200">
            View Project
            <Icon name="arrowRight" className="h-4 w-4" />
          </a>
        </div>
      )}
    </article>
  );
};

export default ProjectCard;
