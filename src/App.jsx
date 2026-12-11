import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Education from "./Components/Education";
import Contact from "./Components/Contact";
import Footer from "./Components/footer";
function App() {
  return (
    <div className="min-h-screen bg-[#080b18] text-white">

      <Navbar />

      <main>
        <Hero
          name="Pooja Salunkhe"
          role="Aspiring Full Stack Developer"
        />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>

  );
}


export default App;