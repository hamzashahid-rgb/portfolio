import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="bg-slate-900 text-white fixed w-304 top-0 left-16 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          
          <h1 className="text-xl font-bold text-indigo-400">
            Hamza.dev
          </h1>

          {/* Desktop */}
          <ul className="hidden md:flex gap-8 font-medium">
            <li><a href="#home" className="hover:text-indigo-400">Home</a></li>
            <li><a href="#about" className="hover:text-indigo-400">About</a></li>
            <li><a href="#services" className="hover:text-indigo-400">Services</a></li>
            <li><a href="#projects" className="hover:text-indigo-400">Projects</a></li>
            <li><a href="#contact" className="hover:text-indigo-400">Contact</a></li>
          </ul>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <ul className="md:hidden bg-slate-800 px-6 pb-4 space-y-3 font-medium">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        )}
      </nav>

      {/* ================= HOME / HERO ================= */}
      <section
        id="home"
        className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white flex items-center pt-24"
      >
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          
          {/* Left */}
          <div>
            <p className="text-indigo-400 font-semibold mb-3">
              Hello, I'm
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Hamza Shahid
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
              Software Engineer & Full Stack Web Developer
            </h2>

            <p className="text-gray-400 leading-relaxed mb-8">
              I build scalable web applications using modern backend and
              frontend technologies. Passionate about APIs, system design,
              and creating high-performance solutions that solve real-world problems.
            </p>

            <div className="justify-center flex gap-4">
              <a
                href="/cv.pdf"
                className="bg-blue-950 text-white px-6 py-3 rounded-xl font-semibold shadow-lg"
              >
                View CV
              </a>
            </div>
          </div>

          {/* Right */}
          <div className="flex justify-center">
            <div className="w-72 h-72 object-cover rounded-full border-4 border-indigo-500">
              <img  className="w-72 h-72 object-cover rounded-full border-indigo-500" src="/hamz.jpg" alt="Hamza Shahid" />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}