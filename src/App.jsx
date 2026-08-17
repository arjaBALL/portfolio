/** @format */

import Navbar from "./assets/components/Navbar";
import Hero from "./assets/components/Hero";
import Projects from "./assets/components/Projects";
import About from "./assets/components/About";
import Contacts from "./assets/components/Contacts";
import Experience from "./assets/components/Experience";

function App() {
  return (
    <div className="relative min-h-screen text-gray-900 dark:text-gray-100">
      {/* Fixed background layer — sits behind all content, doesn't scroll */}
      <div className="fixed inset-0 -z-10 bg-gray-50 dark:bg-gray-950">
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #111 1px, transparent 1px),
              linear-gradient(to bottom, #111 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        <div className="absolute -right-40 -top-40 h-125 w-125 rounded-full bg-amber-400/10 blur-[120px] dark:bg-amber-400/10" />

        <div className="absolute -bottom-40 -left-40 h-125 w-125 rounded-full bg-amber-300/10 blur-[120px] dark:bg-amber-300/10" />
      </div>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contacts />
      </main>
    </div>
  );
}

export default App;
