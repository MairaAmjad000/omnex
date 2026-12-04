import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <div>
        <h1>Page not found</h1>
        <p>The page you are looking for is not available.</p>
        <p><Link href="/">Return home</Link></p>
      </div>
    </main>
  );
}
