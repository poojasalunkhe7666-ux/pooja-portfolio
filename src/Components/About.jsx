function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-[#0b1024] text-white"
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-purple-400 tracking-widest uppercase">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            About <span className="text-purple-400">Me</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div className="bg-white/5 backdrop-blur-xl border border-purple-400/30 rounded-3xl p-8 shadow-2xl hover:shadow-purple-500/20 transition duration-500 hover:-translate-y-2">

            <h3 className="text-2xl font-bold mb-5">
              Hello, I'm Pooja! 👋
            </h3>

            <p className="text-gray-300 leading-8">
              I am a passionate BSc IT student and aspiring
              Full Stack Developer. I enjoy creating modern,
              responsive and user-friendly websites.
              I am continuously learning new technologies
              and improving my programming skills.
            </p>

            <p className="text-gray-300 leading-8 mt-4">
              My goal is to become a skilled IT professional
              and build creative digital solutions.
            </p>

          </div>

          <div className="grid grid-cols-2 gap-5">

            <div className="bg-purple-500/10 border border-purple-400/30 rounded-2xl p-6 text-center hover:scale-105 transition">
              <h3 className="text-3xl font-bold text-purple-400">
                BSc IT
              </h3>
              <p className="text-gray-300 mt-2">Education</p>
            </div>

            <div className="bg-pink-500/10 border border-pink-400/30 rounded-2xl p-6 text-center hover:scale-105 transition">
              <h3 className="text-3xl font-bold text-pink-400">
                4+
              </h3>
              <p className="text-gray-300 mt-2">Projects Goal</p>
            </div>

            <div className="bg-blue-500/10 border border-blue-400/30 rounded-2xl p-6 text-center hover:scale-105 transition">
              <h3 className="text-3xl font-bold text-blue-400">
                Learner
              </h3>
              <p className="text-gray-300 mt-2">Mindset</p>
            </div>

            <div className="bg-indigo-500/10 border border-indigo-400/30 rounded-2xl p-6 text-center hover:scale-105 transition">
              <h3 className="text-3xl font-bold text-indigo-400">
                Future
              </h3>
              <p className="text-gray-300 mt-2">Developer</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;