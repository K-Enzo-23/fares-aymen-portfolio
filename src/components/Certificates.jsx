import Section from "./Section.jsx";
import CertificateCard from "./CertificateCard.jsx";
import { certificates } from "../data/certificates.js";
export default function Certificates() {
  return (
    <Section id="certificates" title="Certificates">
      <div className="certs">{certificates.map((c) => <CertificateCard key={c.name} cert={c} />)}</div>
    </Section>
  );
}
