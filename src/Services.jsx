export default function Services() {
  const services = [
    {
      title: "Backend Development",
      desc: "Building secure, scalable server-side applications, REST APIs, and business logic.",
    },
    {
      title: "Frontend Development",
      desc: "Creating modern, responsive, and user-friendly interfaces using latest technologies.",
    },
    {
      title: "API Integration",
      desc: "Connecting frontend with backend services, third-party APIs, and data systems.",
    },
    {
      title: "Authentication & Security",
      desc: "Implementing login systems, permissions, and data protection strategies.",
    },
    {
      title: "Database Design",
      desc: "Designing optimized schemas, relationships, and performance-driven queries.",
    },
    {
      title: "Deployment & Maintenance",
      desc: "Preparing production-ready builds, debugging, and maintaining live systems.",
    },
  ];

  return (
    <section id="services" className="bg-slate-800 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Services</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I provide end-to-end development solutions from designing
            scalable backend systems to building modern user interfaces.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-slate-900 p-6 rounded-2xl border border-gray-700 hover:border-indigo-500 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-3 text-indigo-400">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}