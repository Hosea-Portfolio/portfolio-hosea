export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: "5rem 0",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      <h2 style={{ fontSize: "2rem", fontWeight: "bold", color: "#e0e6ff" }}>
        01. About
      </h2>
      <p style={{ color: "#a0a9c9", lineHeight: "1.75", maxWidth: "42rem" }}>
        I&apos;m a full-stack developer with a passion for creating elegant
        solutions to complex problems.
      </p>
    </section>
  );
}
