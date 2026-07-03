import { useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  const [activeSection, setActiveSection] = useState("about");

  return (
    <div
      style={{
        backgroundColor: "#0a0e27",
        color: "#e0e6ff",
        minHeight: "100vh",
      }}
    >
      <Navigation
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main
        style={{
          maxWidth: "80rem",
          margin: "0 auto",
          padding: "0 1.5rem 5rem 1.5rem",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "5rem" }}>
          {/* Left Navigation Sidebar */}
          <aside style={{ width: "12rem", flexShrink: 0 }}>
            <nav
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2rem",
                position: "sticky",
                top: "8rem",
              }}
            >
              {[
                { id: "about", label: "ABOUT", ref: "about" },
                { id: "experience", label: "EXPERIENCE", ref: "experience" },
                { id: "projects", label: "PROJECTS", ref: "projects" },
              ].map((item) => (
                <a
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    document
                      .getElementById(item.ref)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    display: "block",
                    fontSize: "0.875rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    paddingLeft: "1rem",
                    borderLeft: "2px solid",
                    borderColor:
                      activeSection === item.id ? "#64ffda" : "#a0a9c9",
                    color: activeSection === item.id ? "#64ffda" : "#a0a9c9",
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <div style={{ flex: 1 }}>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Contact />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
