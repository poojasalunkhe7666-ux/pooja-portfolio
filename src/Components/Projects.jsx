const projects = [
  {
    title: "Personal Portfolio Website",
    description:
      "A responsive personal portfolio website to showcase my skills, education and projects.",
    tech: ["React JS", "Tailwind CSS", "DaisyUI"],
    status: "In Progress",
    icon: "💼",
  },
  {
    title: "Firebase Todo App",
    description:
      "A task management application where users can add, update and delete daily tasks.",
    tech: ["HTML", "CSS", "JavaScript", "Firebase"],
    status: "In Progress",
    icon: "📝",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-[#080b18] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">

        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold tracking-[4px] text-purple-400">
            MY WORK
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            My <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mt-4 text-gray-400">
            Projects I am currently building and learning from.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-xl backdrop-blur-xl transition duration-300 hover:-translate-y-3 hover:border-purple-400/50 hover:shadow-purple-500/10"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-5xl">{project.icon}</span>

                <span className="rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2 text-xs font-semibold text-yellow-300">
                  {project.status}
                </span>
              </div>

              <h3 className="mb-3 text-2xl font-bold">
                {project.title}
              </h3>

              <p className="mb-6 leading-relaxed text-gray-400">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg bg-purple-500/10 px-3 py-2 text-sm text-purple-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;