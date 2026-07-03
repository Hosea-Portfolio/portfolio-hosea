interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navigation({
  activeSection,
  setActiveSection,
}: NavigationProps) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "rgba(10, 14, 39, 0.8)",
        backdropFilter: "blur(12px)",
        zIndex: 50,
        borderBottom: "1px solid rgba(100, 255, 218, 0.2)",
      }}
    >
      <div
        style={{
          maxWidth: "80rem",
          margin: "0 auto",
          padding: "1rem 1.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#64ffda" }}
        >
          {"<"}/{">"}
        </div>

        <div style={{ display: "flex", gap: "2rem" }}>
          {[
            { id: "about", label: "About" },
            { id: "experience", label: "Experience" },
            { id: "projects", label: "Projects" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                document
                  .getElementById(item.id === "about" ? "about" : item.id)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                fontSize: "0.875rem",
                fontWeight: "500",
                transition: "color 0.2s",
                border: "none",
                backgroundColor: "transparent",
                cursor: "pointer",
                color: activeSection === item.id ? "#64ffda" : "#a0a9c9",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <a
          href="#contact"
          style={{
            padding: "0.5rem 1rem",
            border: "1px solid #64ffda",
            color: "#64ffda",
            textDecoration: "none",
            transition: "background-color 0.2s",
            borderRadius: "0.25rem",
            cursor: "pointer",
          }}
        >
          Contact
        </a>
      </div>
    </nav>
  );
}
