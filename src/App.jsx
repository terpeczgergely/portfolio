import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import About from "./components/About";
import Footer from "./components/Footer";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-900">
      {/* Navigation will go here */}
      <Navbar />

      {/* Main content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Skills Section */}
        <Skills />
        {/* Projects Section */}
       <Projects />
      {/* Contact Section */}
       <Contact /> 
      </main>
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
