export default function Projects() {
  const projects = [
    {
      title: "Hospital Management System",
      desc: "Full stack app managing patients, doctors, appointments, and reports using Django REST API and React.",
      link: "https://github.com/hamzashahid-rgb",
    },
    {
      title: "E-commerce Platform",
      desc: "A scalable online store with product catalog, shopping cart, and payment integration using React & Node.js.",
      link: "https://github.com/hamzashahid-rgb",
    },
    {
      title: "Social Media App",
      desc: "Connect with friends, post updates, and chat in real-time using React, Node.js, and Socket.IO.",
      link: "https://github.com/hamzashahid-rgb",
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio built with React and Tailwind CSS showcasing projects, skills, and contact form.",
      link: "https://github.com/hamzashahid-rgb",
    },
    {
      title: "Blog Platform",
      desc: "Create, edit, and publish blog posts with REST API backend and rich text editor frontend.",
      link: "https://github.com/hamzashahid-rgb",
    },
    {
      title: "Task Management App",
      desc: "Kanban-style task manager with drag-and-drop functionality using React and Django REST Framework.",
      link: "https://github.com/hamzashahid-rgb",
    },
    {
      title: "Chat Application",
      desc: "Real-time chat application with authentication, private rooms, and notifications using Node.js & React.",
      link: "https://github.com/hamzashahid-rgb",
    },
    {
      title: "Job Portal",
      desc: "Platform connecting employers and candidates, with resume upload, job posting, and search filters.",
      link: "https://github.com/hamzashahid-rgb",
    },
    {
      title: "Online Learning Platform",
      desc: "Courses, video streaming, quizzes, and student dashboard built with React & Node.js.",
      link: "https://github.com/hamzashahid-rgb",
    },
  ];

  return (
    <section id="projects" className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Some of my full-stack projects demonstrating my skills in building
            scalable, secure, and modern web applications.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 p-6 rounded-2xl border border-gray-700 hover:border-indigo-500 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-indigo-400">
                {project.title}
              </h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                {project.desc}
              </p>
              <a
                href={project.link}
                className="text-indigo-500 font-semibold hover:underline"
              >
                View Project
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}