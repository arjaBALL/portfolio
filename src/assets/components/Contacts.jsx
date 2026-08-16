/** @format */
import Inputs from "./Inputs";
import Icon from "./Icons";

const Contacts = () => {
  return (
    <section id="contacts" className="scroll-mt-16 py-16 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="font-inter text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          <span>&lt;</span> <span className="text-amber-500">CONTACT</span>{" "}
          <span>/&gt;</span>
        </p>

        <div className="mt-5 grid grid-cols-1 gap-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm transition-colors dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-8 md:grid-cols-2 md:gap-10">
          {/* Left: pitch */}
          <div className="flex flex-col justify-center">
            <p className="font-outfit text-2xl font-bold leading-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
              Have a problem to solve?{" "}
              <span className="text-amber-500">
                Let&apos;s build it together.
              </span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              I&apos;m looking for opportunities to grow as a full-stack
              developer, gain real-world experience, and build solutions to
              meaningful problems. I&apos;m open to junior or entry-level roles
              and freelance projects.
            </p>

            <small className="mt-2">
              Get in touch with me in other social account
            </small>
            <p className="mt-6 text-xs font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Or find me on
            </p>

            <div className="mt-3 flex items-center justify-center gap-3 sm:justify-start">
              <a
                href="https://github.com/ArjaBall"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 transition-all hover:border-amber-500 hover:text-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
                <Icon
                  name="github"
                  className="text-base transition-transform group-hover:scale-110"
                />
              </a>

              <a
                href="https://www.facebook.com/johnarjay.dacuyan.1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 transition-all hover:border-amber-500 hover:text-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
                <Icon
                  name="facebook"
                  className="text-base transition-transform group-hover:scale-110"
                />
              </a>

              <a
                href="www.linkedin.com/in/john-arjay-dacuyan-272882288"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 bg-white text-zinc-900 transition-all hover:border-amber-500 hover:text-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
                <Icon
                  name="linkedin"
                  className="text-base transition-transform group-hover:scale-110"
                />
              </a>
            </div>

            <div className="mt-6 hidden items-center gap-2 text-xs text-zinc-400 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Usually responds within 24 hours
            </div>
          </div>

          {/* Right: form */}
          <div>
            <form action="" className="space-y-5">
              <Inputs
                label="Name"
                name="name"
                placeholder="Your name"
                required
              />
              <Inputs
                label="Subject"
                name="subject"
                placeholder="What is this about?"
              />
              <Inputs
                label="Message"
                name="message"
                type="textarea"
                placeholder="Tell me a bit about the project..."
                required
              />

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 active:scale-[0.98] sm:w-auto">
                  Send message
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </button>

                <a
                  href="/cv.pdf"
                  download
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-all hover:border-amber-500 hover:text-amber-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 sm:w-auto">
                  Download CV
                  <span className="transition-transform group-hover:translate-y-0.5">
                    ↓
                  </span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
