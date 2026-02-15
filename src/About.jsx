export default function About() {
  return (
      <section id="about" className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl max-auto">
          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">About Me</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Passionate software engineer focused on building scalable backend
              systems, modern web applications, and secure APIs.
            </p>
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-indigo-400">
                Who I Am
              </h3>

              <p className="text-gray-400 leading-relaxed mb-4">
                I'm a Full Stack Developer with strong expertise in backend
                development, RESTful APIs, authentication systems, and database
                design. I enjoy transforming complex problems into simple,
                efficient, and scalable solutions.
              </p>

              <p className="text-gray-400 leading-relaxed">
                I continuously learn modern technologies and best engineering
                practices to build production-ready applications.
              </p>
            </div>

            {/* Right - Skills */}
            <div className="space-y-5">
              <h3 className="text-2xl font-semibold mb-4 text-indigo-400">
                Technical Skills
              </h3>

              {[
                "Backend Development",
                "REST API Design",
                "Authentication & Security",
                "Database Architecture",
                "Frontend Development",
              ].map((skill, index) => (
                <div key={index}>
                  <p className="mb-2 text-gray-300">{skill}</p>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-indigo-500 h-2 rounded-full w-4/5"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
  );
}
