function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080b18] px-6 py-10 text-white">

      <div className="mx-auto max-w-6xl">

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold">
              Pooja
              <span className="text-purple-400">.</span>
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Aspiring Full Stack Developer
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-400">
            <a href="#home" className="transition hover:text-purple-400">Home</a>
            <a href="#about" className="transition hover:text-purple-400">About</a>
            <a href="#skills" className="transition hover:text-purple-400">Skills</a>
            <a href="#projects" className="transition hover:text-purple-400">Projects</a>
            <a href="#contact" className="transition hover:text-purple-400">Contact</a>
          </div>

        </div>

        <div className="my-8 h-px bg-white/10"></div>

        <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-gray-500 md:flex-row">

          <p>
            © {new Date().getFullYear()} Pooja Salunkhe. All Rights Reserved.
          </p>

          <p>
            Designed & Built with ❤️ by Pooja
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;