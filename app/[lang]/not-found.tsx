import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="display">Page not found · Sayfa bulunamadı</h1>
        <p style={{ marginTop: 32 }}>
          <Link href="/en" className="text-link">English →</Link>{"  "}
          <Link href="/tr" className="text-link">Türkçe →</Link>
        </p>
      </div>
    </section>
  );
}
