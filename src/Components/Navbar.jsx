import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Education",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-12 pt-5">

      <div className="max-w-7xl mx-auto navbar relative bg-[#11152b]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_10px_40px_rgba(100,50,255,0.2)] px-5">

        {/* Logo */}
        <div className="navbar-start">
          <a href="#home" className="text-2xl font-extrabold tracking-wide">
            <span className="text-white">Pooja</span>
            <span className="text-purple-400">.</span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-end hidden lg:flex">
          <ul className="menu menu-horizontal items-center gap-1">

            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="text-gray-300 font-medium rounded-xl hover:bg-purple-500/20 hover:text-purple-300 hover:-translate-y-1 transition-all duration-300"
                >
                  {link}
                </a>
              </li>
            ))}

          </ul>

          <a
            href="#contact"
            className="ml-4 btn border-0 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/30 hover:scale-105 hover:shadow-purple-500/50 transition-all"
          >
            Let's Talk ✨
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="navbar-end lg:hidden">
          <button
            className="btn btn-square btn-ghost text-white text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden absolute right-4 top-full mt-2 w-56 bg-[#11152b]/95 backdrop-blur-xl border border-purple-400/30 rounded-2xl shadow-2xl p-3 z-50">
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="block p-3 rounded-xl text-gray-200 hover:bg-purple-500/20 hover:text-purple-300 transition-all"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

        </div>
      )}

    </nav>
  );
}

export default Navbar;