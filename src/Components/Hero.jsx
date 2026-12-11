function Hero({ name, role }) {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 md:px-16 pt-28 pb-16 overflow-hidden relative"
    >
      {/* Background Glow */}
      <div className="absolute w-72 h-72 bg-purple-600/20 blur-[120px] rounded-full top-20 left-10"></div>
      <div className="absolute w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full bottom-10 right-10"></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* Left Content */}
        <div className="text-center md:text-left">

          <span className="inline-block px-5 py-2 rounded-full border border-purple-400/30 bg-purple-500/10 text-purple-300 mb-7">
            ✨ Welcome to my portfolio
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Hi, I'm
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 mt-2">
              {name}
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mt-6 font-semibold">
            {role}
          </h2>

          <p className="text-gray-400 mt-6 leading-8 max-w-lg mx-auto md:mx-0">
            I am passionate about building beautiful,
            responsive and user-friendly websites.
            I love learning new technologies and
            turning creative ideas into reality.
          </p>

          <div className="flex flex-wrap gap-4 mt-9 justify-center md:justify-start">

            <a
              href="#projects"
              className="btn border-0 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/30 hover:scale-110 transition-all"
            >
              View My Work →
            </a>

            <a
              href="#contact"
              className="btn btn-outline border-purple-400 text-purple-300 rounded-xl hover:bg-purple-600 hover:border-purple-600"
            >
              Contact Me
            </a>

          </div>

          <div className="flex gap-5 mt-10 justify-center md:justify-start text-gray-400 text-sm">
            <span>💻 Web Development</span>
            <span>🚀 Creative Ideas</span>
          </div>

        </div>

        {/* Right Profile Image */}
        <div className="flex justify-center items-center relative">

          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-purple-600/20 blur-3xl"></div>

          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-purple-500 via-pink-500 to-blue-500 shadow-[0_0_60px_rgba(139,92,246,0.45)] hover:scale-105 transition-transform duration-500">

            <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#080b18]">
              <img
                src="/pooja.jpeg"
                alt="Pooja Salunkhe"
                className="w-full h-full object-cover"
              />
            </div>

          </div>

          

        </div>

      </div>
    </section>
  );
}

export default Hero;