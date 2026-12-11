function Education() {
  return (
    <section
      id="education"
      className="bg-[#080b18] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-5xl">

        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold tracking-[4px] text-purple-400">
            MY ACADEMIC BACKGROUND
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <p className="mt-4 text-gray-400">
            My educational journey and academic foundation.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="group relative overflow-hidden rounded-3xl border border-purple-400/20 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-purple-400/60 md:p-10">

            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-purple-600/10 blur-3xl"></div>

            <div className="relative">

              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-3xl shadow-lg shadow-purple-500/30">
                  🎓
                </div>

                <span className="rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 text-xs font-semibold text-green-300">
                  Currently Pursuing
                </span>
              </div>

              <p className="mb-3 text-sm font-semibold tracking-widest text-purple-400">
                BACHELOR'S DEGREE
              </p>

              <h3 className="mb-5 text-2xl font-bold leading-snug md:text-3xl">
                Bachelor of Science in Information Technology
              </h3>

              <div className="space-y-4 border-l-2 border-purple-500/50 pl-5">

                <div>
                  <p className="text-sm text-gray-400">College</p>
                  <p className="font-semibold text-gray-200">
                    ASM College of Science, Commerce and Information Technology, Pimpri
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">University</p>
                  <p className="font-semibold text-gray-200">
                    Savitribai Phule Pune University (SPPU)
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-400">Academic Status</p>
                  <p className="font-semibold text-gray-200">
                    Third Year – Pursuing
                  </p>
                </div>

              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="mb-3 font-semibold text-purple-300">
                  Areas of Learning
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Programming",
                    "Web Development",
                    "Database Management",
                    "Software Development",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-lg bg-purple-500/10 px-3 py-2 text-sm text-purple-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Education;