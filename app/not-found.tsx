export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <div>
        <h1 style={{ fontWeight: 500, fontSize: 40, letterSpacing: "-0.03em" }}>Page Not Found</h1>
        <p style={{ marginTop: 16 }}>
          <a href="/" style={{ color: "#8FBFD4" }}>Back to Principles REI</a>
        </p>
      </div>
    </main>
  );
}
