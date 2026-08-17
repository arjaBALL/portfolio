/** @format */

const ExperienceCard = ({ role, company, work_type, tenure, details }) => {
  return (
    <article className="group flex h-full flex-col gap-2 rounded-2xl border border-l-4 border-zinc-200 border-l-amber-500 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:border-l-amber-600 dark:bg-white/5">
      <h3 className="font-outfit text-lg font-semibold text-gray-900 transition-colors group-hover:text-amber-500 dark:text-zinc-100">
        {role}
      </h3>
      <p className="font-outfit text-xs font-extralight text-zinc-600 dark:text-zinc-500">
        {company} — {work_type}
      </p>
      <p className="font-outfit text-xs font-light uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        {tenure}
      </p>
      <p className="font-outfit mt-1 text-sm font-normal leading-relaxed text-zinc-700 dark:text-zinc-300">
        {details}
      </p>
    </article>
  );
};

export default ExperienceCard;
