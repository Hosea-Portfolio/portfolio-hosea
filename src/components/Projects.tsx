export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "5rem 0",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      <h2 style={{ fontSize: "2rem", fontWeight: "bold", color: "#e0e6ff" }}>
        03. Projects
      </h2>
      <div
        style={{
          padding: "2rem",
          backgroundColor: "#1a1f3a",
          borderRadius: "0.25rem",
          border: "1px solid rgba(100, 255, 218, 0.2)",
        }}
      >
        <h3
          style={{
            fontSize: "1.5rem",
            fontWeight: "600",
            color: "#e0e6ff",
            marginBottom: "1rem",
          }}
        >
          Featured Project
        </h3>
        <p style={{ color: "#a0a9c9", lineHeight: "1.75" }}>
          Check out my portfolio projects and contributions
        </p>
      </div>
    </section>
  );
}
