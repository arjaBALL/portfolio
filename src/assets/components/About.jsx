/** @format */

const About = () => {
  return (
    <section id="about" className="px-5 py-12 sm:px-6 scroll-mt-16 ">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        {/* Section Label */}
        <p className="font-outfit text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <span>&lt;</span> <span className="text-amber-500">ABOUT</span>{" "}
          <span>/&gt;</span>
        </p>

        <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2">
          {/* About Content */}
          <div>
            <div className="space-y-5 text-base leading-8 text-zinc-600 dark:text-zinc-400">
              <p>
                I'm a{" "}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  Full-Stack Web Developer
                </span>{" "}
                focused on building modern, responsive, and user-friendly web
                applications.
              </p>

              <p>
                I work primarily with{" "}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  Laravel, React, JavaScript, and MySQL
                </span>
                , with experience using{" "}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  Bootstrap, Tailwind CSS, HTML, and CSS
                </span>{" "}
                to create clean and responsive user interfaces.
              </p>

              <p>
                I enjoy turning ideas and requirements into web applications
                that solve real-world problems. From creating interactive
                frontends to developing APIs, backend systems, and business
                logic, I focus on building solutions that are reliable,
                maintainable, usable, and scalable.
              </p>

              <p>
                I'm continuously learning, improving my skills, and exploring
                better ways to build modern web applications and deliver
                meaningful solutions.
              </p>
            </div>
          </div>

          {/* Card */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm transition-colors dark:border-zinc-800 dark:bg-zinc-900/60">
            <p className="font-outfit text-lg font-semibold text-zinc-900 dark:text-white">
              1.5 years of learning, building, and improving.
            </p>

            <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Continuously developing my skills and building better web
              solutions.
            </p>

            <p className="font-outfit text-xs font-medium text-zinc-500 dark:text-zinc-400 mt-2">
              <span>&lt;</span>{" "}
              <span className="text-amber-500">TECH STACK</span>{" "}
              <span>/&gt;</span>
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-1 mt-2 gap-2">
              <div className="rounded-md border border-zinc-200 border-l-4 border-l-amber-500 bg-white p-4 dark:border-zinc-800 dark:border-l-amber-500 dark:bg-zinc-900">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <div className="w-40 shrink-0">
                    <h3 className="font-outfit font-semibold text-zinc-900 dark:text-white">
                      Frontend
                    </h3>
                    <small className="text-xs font-light text-zinc-500 dark:text-zinc-400">
                      Interface
                    </small>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["React", "CSS", "HTML", "Bootstrap"].map((tech) => (
                      <span
                        key={tech}
                        className="relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-60 motion-reduce:animate-none" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                        </span>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-md border border-zinc-200 border-l-4 border-l-amber-500 bg-white p-4 dark:border-zinc-800 dark:border-l-amber-600 dark:bg-zinc-900">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <div className="w-40 shrink-0">
                    <h3 className="font-outfit font-semibold text-zinc-900 dark:text-white">
                      Backend
                    </h3>
                    <small className="text-xs font-light text-zinc-500 dark:text-zinc-400">
                      Application Logic
                    </small>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["Laravel", "PHP", "CodeIgniter 3"].map((tech) => (
                      <span
                        key={tech}
                        className="relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-600 opacity-60 motion-reduce:animate-none" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-600" />
                        </span>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-md border border-zinc-200 border-l-4 border-l-amber-500 bg-white p-4 dark:border-zinc-800 dark:border-l-amber-700 dark:bg-zinc-900">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <div className="w-40 shrink-0">
                    <h3 className="font-outfit font-semibold text-zinc-900 dark:text-white">
                      Database
                    </h3>
                    <small className="text-xs font-light text-zinc-500 dark:text-zinc-400">
                      Data Storage
                    </small>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {["MySQL"].map((tech) => (
                      <span
                        key={tech}
                        className="relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-60 motion-reduce:animate-none" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                        </span>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
