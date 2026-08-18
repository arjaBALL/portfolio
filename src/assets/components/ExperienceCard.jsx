/** @format */
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Icon from "./Icons";

const ExperienceCard = ({
  role,
  company,
  work_type,
  tenure,
  details,
  systems = [],
}) => {
  const [openSystems, setOpenSystems] = useState({});

  const toggleSystem = (name) => {
    setOpenSystems((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <article className="group flex h-full flex-col gap-2 rounded-2xl border border-l-4 border-zinc-200 border-l-amber-500 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:border-l-amber-600 dark:bg-white/5">
      <div className="flex justify-between items-start">
        <h3 className="font-outfit text-lg font-semibold text-gray-900 transition-colors group-hover:text-amber-500 dark:text-zinc-100">
          {role}
        </h3>
        <p className="font-outfit whitespace-nowrap rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-zinc-500 dark:bg-white/5 dark:text-zinc-400">
          {tenure}
        </p>
      </div>
      <p className="font-outfit text-xs font-extralight text-zinc-600 dark:text-zinc-500">
        {company} — {work_type}
      </p>
      <div className="border-t border-zinc-200 pt-2 dark:border-zinc-700"></div>
      <p className="font-outfit mt-1 w-1/2 text-sm font-normal leading-relaxed text-zinc-700 dark:text-zinc-300">
        {details}
      </p>

      <small className="font-outfit py-2 text-[11px] font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-500">
        Systems
      </small>

      <div className="border-t border-zinc-200 pt-4 dark:border-zinc-700"></div>

      <div className="flex flex-col gap-4">
        {systems.map((system, index) => {
          const isOpen = !!openSystems[system.system_name];

          return (
            <div key={system.system_name}>
              <button
                type="button"
                onClick={() => toggleSystem(system.system_name)}
                aria-expanded={isOpen}
                className="group/system flex w-full cursor-pointer items-center justify-between gap-3 py-1 text-left">
                <div className="flex items-center gap-2">
                  <p className="font-outfit font-extrabold text-2xl text-gray-900 transition-colors group-hover/system:text-amber-500 dark:text-zinc-100">
                    {system.system_name}
                  </p>
                  {system.work_status && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {system.work_status}
                    </span>
                  )}
                </div>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 text-zinc-400 transition-transform duration-300 group-hover/system:text-amber-500 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}>
                <div className="min-h-0 overflow-hidden">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-3">
                    <div>
                      <p className="font-outfit text-sm font-light text-amber-600 dark:text-amber-500 mb-2">
                        {system.work_module}
                      </p>
                      <p className="font-inter text-xs font-extralight leading-relaxed text-gray-500 dark:text-gray-400">
                        {system.work_details}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {(system.technologies || []).map((technology) => (
                          <span
                            key={technology.name}
                            className="inline-flex items-center gap-2 font-light rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs   transition-colors hover:border-amber-300 hover:bg-amber-50 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:border-amber-500/30 dark:hover:bg-amber-500/5">
                            <Icon name={technology.icon} className="h-4 w-4" />
                            {technology.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-outfit text-[11px] font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
                        Key Contributions
                      </p>
                      <ul className="flex flex-col gap-3">
                        {(system.tasks || []).map((task) => (
                          <li
                            key={task.name}
                            className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500" />
                            <span className="font-inter text-xs font-normal leading-relaxed text-gray-600 dark:text-gray-300 border-b border-dashed border-zinc-700 pb-2">
                              {task.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {index < systems.length - 1 && (
                <div className="border-t border-zinc-200 mt-4 dark:border-zinc-700"></div>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
};

export default ExperienceCard;
