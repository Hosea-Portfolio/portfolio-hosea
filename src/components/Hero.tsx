import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: "5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          marginBottom: "5rem",
        }}
      >
        <div style={{ display: "inline-block" }}>
          <p
            style={{
              color: "#64ffda",
              fontSize: "1.125rem",
              fontFamily: "monospace",
              fontWeight: "600",
            }}
          >
            Hi, my name is
          </p>
        </div>

        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: "bold",
            color: "#e0e6ff",
          }}
        >
          Your Name Here
        </h1>

        <h2
          style={{
            fontSize: "clamp(1.875rem, 4vw, 3rem)",
            fontWeight: "bold",
            color: "#a0a9c9",
          }}
        >
          I build amazing digital experiences.
        </h2>

        <p
          style={{
            maxWidth: "42rem",
            color: "#a0a9c9",
            fontSize: "1.125rem",
            lineHeight: "1.75",
            marginTop: "2rem",
          }}
        >
          I&apos;m passionate about crafting accessible, pixel-perfect user
          interfaces that blend thoughtful design with robust engineering. My
          favorite work lies at the intersection of design and development,
          creating experiences that not only look great but are meticulously
          built for performance and usability.
        </p>

        <div style={{ paddingTop: "2rem" }}>
          <a
            href="#about"
            style={{
              display: "inline-block",
              padding: "1rem 2rem",
              border: "2px solid #64ffda",
              color: "#64ffda",
              textDecoration: "none",
              transition: "all 0.3s",
              fontFamily: "monospace",
              fontSize: "0.875rem",
              fontWeight: "600",
              borderRadius: "0.25rem",
              cursor: "pointer",
            }}
          >
            Check out my work →
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "8rem",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          animation: "bounce 2s infinite",
        }}
      >
        <ChevronDown style={{ color: "#64ffda" }} size={24} />
      </div>
    </section>
  );
}
