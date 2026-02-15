export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-800 text-white py-20 px-6"
    >
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Contact Me</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project or opportunity? Let's get in touch! Fill out the form below or email me directly.
          </p>
        </div>

        {/* Form */}
        <form className="bg-slate-900 p-8 rounded-2xl shadow-lg space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-xl bg-slate-700 border border-gray-600 focus:outline-none focus:border-indigo-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-xl bg-slate-700 border border-gray-600 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <textarea
            placeholder="Your Message"
            className="w-full px-4 py-3 rounded-xl bg-slate-700 border border-gray-600 focus:outline-none focus:border-indigo-500 h-32 resize-none"
          ></textarea>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-xl font-semibold shadow-lg transition"
          >
            Send Message
          </button>
        </form>

        {/* Optional Direct Contact */}
        <div className="text-center mt-8 text-gray-400">
          <p>Email: <a href="mailto:hamzishahid178@gmail.com" className="text-indigo-400 hover:underline">hamzishahid178@gmail.com</a></p>
          <p>Phone: <span className="text-indigo-400">+92 317 4104108</span></p>
        </div>
      </div>
    </section>
  );
}