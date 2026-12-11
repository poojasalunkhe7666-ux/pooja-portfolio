const skills = [
  { name: "HTML5", icon: "🌐", level: "Web Structure" },
  { name: "CSS3", icon: "🎨", level: "Web Styling" },
  { name: "JavaScript", icon: "⚡", level: "Programming" },
  { name: "React JS", icon: "⚛️", level: "Frontend Development" },
  { name: "Python", icon: "🐍", level: "Programming" },
  { name: "Firebase", icon: "🔥", level: "Backend & Database" },
  { name: "Tailwind CSS", icon: "💨", level: "CSS Framework" },
  { name: "Git & GitHub", icon: "💻", level: "Version Control" },
];

function Skills() {
  return (
    <section id="skills" className="bg-[#080b18] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">

        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold tracking-[4px] text-purple-400">
            WHAT I KNOW
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            My <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            Technologies and tools I am learning and working with.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 text-center shadow-lg backdrop-blur-lg transition duration-300 hover:-translate-y-3 hover:border-purple-400/60 hover:bg-purple-500/10"
            >
              <div className="mb-5 text-5xl transition duration-300 group-hover:scale-125">
                {skill.icon}
              </div>

              <h3 className="text-xl font-bold">{skill.name}</h3>

              <p className="mt-2 text-sm text-gray-400">
                {skill.level}
              </p>

              <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-24"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills