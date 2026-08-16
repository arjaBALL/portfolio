/** @format */

import Buttons from "./Buttons";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden px-5 py-10 sm:min-h-[calc(100vh-4rem)] sm:px-6 sm:py-20 scroll-mt-16">
      {/* ambient accent — subtle, off to the side, not centered/generic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-gradient-to-br from-green-500/10 via-transparent to-transparent blur-3xl dark:from-green-400/10"
      />

      <div className="mx-auto w-full max-w-7xl sm:px-6">
        <div className="max-w-3xl">
          <span className="inline-flex flex-col items-start gap-1.5 rounded-full border border-white/40 bg-white/30 px-3 py-1.5 font-mono text-xs font-medium text-gray-800 shadow-[0_8px_32px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-gray-200 sm:flex-row sm:items-center sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              status: available
            </span>
            <span className="hidden text-gray-500 dark:text-gray-600 sm:inline">
              ·
            </span>
            <span className="font-normal text-gray-600 dark:text-gray-400">
              open to roles & freelance
            </span>
          </span>

          <h1 className="mt-6 font-outfit text-4xl font-bold leading-[1.08] tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            I build systems that hold up under real-world edge cases.
          </h1>

          <p className="mt-4 font-mono text-xs uppercase tracking-wider text-gray-500 dark:text-gray-500 sm:text-sm">
            Full-Stack
            Developer&nbsp;&nbsp;/&nbsp;&nbsp;Philippines&nbsp;&nbsp;/&nbsp;&nbsp;Remote
            & On-site
          </p>

          <p className="mt-5 max-w-xl font-inter text-base leading-7 text-gray-600 dark:text-gray-400 sm:text-lg sm:leading-8">
            Full-stack developer building reliable software and turning
            complicated problems into simple experiences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Buttons variant="secondary" icon="mail" href="#contact">
              Contact Me
            </Buttons>

            <Buttons variant="outline" icon="arrowRight" href="#projects">
              View Projects
            </Buttons>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
