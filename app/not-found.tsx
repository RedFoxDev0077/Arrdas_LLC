import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center" }}>
      <div className="container">
        <h1>404</h1>
        <p style={{ margin: "14px 0 26px" }}>Sorry, the page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}
