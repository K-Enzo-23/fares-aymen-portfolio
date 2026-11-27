import ExtLink from "./ExtLink.jsx";
export default function CertificateCard({ cert: c }) {
  return (
    <article className="card cert">
      <div className={`cert-badge ${c.badge === "aws" ? "aws" : ""}`} aria-hidden="true">{c.badge}</div>
      <div className="cert-main">
        <h3>{c.name}</h3>
        <p className="cert-meta">{c.issuer} · {c.date}</p>
        <p>{c.description}</p>
        <ExtLink href={c.url} className="btn ghost" aria-label={`Verify certificate: ${c.name}`}>Verify Certificate</ExtLink>
      </div>
    </article>
  );
}
