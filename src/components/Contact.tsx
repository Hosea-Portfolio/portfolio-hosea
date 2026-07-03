export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "6rem 0",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "2rem", fontWeight: "bold", color: "#e0e6ff" }}>
        04. Get In Touch
      </h2>
      <p
        style={{
          color: "#a0a9c9",
          fontSize: "1.125rem",
          lineHeight: "1.75",
          maxWidth: "42rem",
          margin: "0 auto",
        }}
      >
        I&apos;m always open to discussing new projects and opportunities.
      </p>
      <div
        style={{
          padding: "2rem 0",
          borderTop: "1px solid rgba(100, 255, 218, 0.2)",
          marginTop: "2rem",
        }}
      >
        <a
          href="mailto:hello@example.com"
          style={{
            color: "#64ffda",
            textDecoration: "none",
            fontSize: "1.125rem",
          }}
        >
          hello@example.com
        </a>
      </div>
    </section>
  );
}
