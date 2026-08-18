/** @format */
import ExperienceCard from "./ExperienceCard";

const experiences = [
  {
    role: "Full-Stack Web Developer",
    company: "Bureau of Fishiries and Aquatic Resources",
    work_type: "On-site",
    tenure: "July 2025 → present",
    details:
      "Create systems that automate and digitalize workflows, enabling faster, more efficient, and seamless work processing. Enhance existing systems by modernizing outdated UI designs, improving usability, and resolving errors and bugs to ensure a more reliable and efficient user experience.",
    systems: [
      {
        system_name: "HRMIS",
        work_module: "Document generation module",
        work_details:
          "Added a new page to the existing HRMIS platform for generating PDF output — employee records and contract templates — directly from system data, replacing manual document handling.",
        work_status: "Live",
        technologies: [
          { name: "PDF Generation" },
          { name: "Template Engine" },
          { name: "UI Integration" },
        ],
        tasks: [
          {
            name: "PDF UI — built the interface for generating and previewing documents",
          },
          {
            name: "Contract templates — structured, reusable layouts mapped to employee data",
          },
        ],
      },
      {
        system_name: "RGO",
        work_module: "Data analytics module",
        work_details:
          "Built a new analytics page from the ground up — backend data processing and the UI on top of it — giving the system a reporting view it didn't previously have.",
        work_status: "Resolved",
        technologies: [
          { name: "Backedn API" },
          { name: "Data Aggregation" },
          { name: "Dashboard UI" },
        ],
        tasks: [
          {
            name: "Backend — queries and aggregation logic for the analytics dataset",
          },
          {
            name: "UI — new page presenting the processed data to end users",
          },
          {
            name: "Ownership — built and shipped both layers end to end",
          },
        ],
      },

      {
        system_name: "VTTS",
        work_module: "Core Platform Update",
        work_details:
          "Worked across the full existing system — refreshed the UI, reworked backend logic, and redesigned how data flows through the system along with the underlying calculation algorithm.",
        work_status: "Resolved",
        technologies: [
          { name: "UI Rework" },
          { name: "Backend Logic" },
          { name: "Algorithm Design" },
        ],
        tasks: [
          {
            name: "UI — updated existing screens for clarity and consistency",
          },
          {
            name: "Backend — revised processing logic behind the interface",
          },
          {
            name: "System flow — redesigned the sequence and rules the algorithm follows",
          },
        ],
      },

      {
        system_name: "ITAMS",
        work_module: "System Rebuild & Modernization",
        work_details:
          "Rebuilt ITAMS, an attendance and time-tracking system, migrating it from plain PHP to CodeIgniter 3 and reconstructing its entire feature set on a proper framework instead of a direct lift-and-shift.",
        work_status: "Resolved",
        technologies: [
          { name: "CodeIgniter 3" },
          { name: "RBAC" },
          { name: "Biometric Integration" },
          { name: "Auto-Calculation" },
          { name: "Whole System UI" },
          { name: "Printing Raw and Process DTR" },
          { name: "Uploading & Printing Raw Logs" },
          { name: "User Creation" },
          { name: "User Authorization" },
          { name: "Attendance Exception" },
          { name: "Data Management" },
        ],
        tasks: [
          {
            name: "UI — refined existing screens for greater clarity and consistency",
          },
          {
            name: "Backend — reworked the processing logic powering the interface",
          },
          {
            name: "System flow — redesigned the sequence and rules driving the algorithm",
          },
          {
            name: "RBAC — implemented role-based access control to restrict features by user role",
          },
          {
            name: "Biometric integration — connected the system to biometric devices for automated time capture",
          },
          {
            name: "Auto-calculation — built logic to automatically compute hours, tardiness, and pay-related values",
          },
          {
            name: "DTR processing — enabled printing of raw and processed Daily Time Records",
          },
          {
            name: "Raw log handling — added upload and printing support for raw attendance logs",
          },
          {
            name: "User management — built user creation and authorization flows for account provisioning",
          },
          {
            name: "Attendance exceptions — handled edge cases like missed punches, late entries, and overrides",
          },
          {
            name: "Data management — structured storage and retrieval for attendance records across the system",
          },
        ],
      },
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="px-5 py-12 sm:px-6 scroll-mt-16 ">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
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
