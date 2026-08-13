import Buttons from "./Buttons";

const Hero = () => {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] items-center px-5 py-16 sm:px-6 sm:py-20 md:py-24">
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/30 px-3 py-1.5 font-mono text-xs font-medium text-gray-800 shadow-[0_8px_32px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-gray-200 sm:px-4 sm:py-2 sm:text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            status: available
            <span className="text-gray-500 dark:text-gray-600">·</span>
            <span className="font-normal text-gray-600 dark:text-gray-400">
              open to roles & freelance
            </span>
          </span>

          <h1 className="mt-5 font-outfit text-4xl font-bold leading-tight tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl md:mt-6 md:text-6xl lg:text-7xl">
            I build systems that hold up under real-world edge cases.
          </h1>

          <p className="mt-5 font-inter text-xs font-light text-gray-600 dark:text-gray-400 sm:text-sm">
            Full-Stack Developer · Philippines · Remote · On-site
          </p>

          <p className="mt-5 max-w-2xl font-inter text-base leading-7 text-gray-600 dark:text-gray-400 sm:mt-6 sm:text-lg sm:leading-8">
            Full-stack developer building reliable software and turning
            complicated problems into simple experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Buttons variant="primary" icon="mail" href="#contact">
              Contact Me
            </Buttons>

            <Buttons
              variant="secondary"
              icon="download"
              iconPosition="left"
              href="/resume.pdf">
              Download CV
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
