import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div>
        <div
          style={{
            fontSize: "clamp(4rem, 20vw, 8rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            color: "var(--accent)",
            lineHeight: 1,
          }}
        >
          404
        </div>
        <h1 style={{ fontSize: "1.5rem", margin: "0.5rem 0 0" }}>
          This page wandered off.
        </h1>
        <p
          style={{
            color: "var(--muted)",
            maxWidth: "40ch",
            margin: "0.75rem auto 1.75rem",
          }}
        >
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link className="btn btn--primary" href="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
