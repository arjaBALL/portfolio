/** @format */
import ExperienceCard from "./ExperienceCard";

const experiences = [
  {
    role: "Full-Stack Web Developer",
    company: "Bureau of Fishiries and Aquatic Resources",
    work_type: "On-site",
    tenure: "July 2025 -> present",
    details:
      "Create systems that automize, digitalize and fast work processing ",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="px-5 py-12 sm:px-6 scroll-mt-16 ">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* Section Label */}
        <p className="font-outfit text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <span>&lt;</span> <span className="text-amber-500">EXPERIENCE</span>{" "}
          <span>/&gt;</span>
        </p>
        <div className="mt-12 flex flex-col gap-6">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.role} {...experience} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
