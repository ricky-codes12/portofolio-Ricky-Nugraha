import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "../i18n";

function Certificates({ language }) {
  const { certificates, nav } = getTranslations(language);

  return (
    <section className="section certificates" id="certificates">
      <div className="section__head" data-reveal>
        <h2>{nav.certificates}</h2>
      </div>
      <ul className="record-list record-list--links" data-reveal>
        {certificates.items.map((certificate) => (
          <li key={certificate.title}>
            <a href={certificate.url} target="_blank" rel="noreferrer">
              <div>
                <strong>{certificate.title}</strong>
                <span>{certificate.issuer}, {certificate.year}</span>
              </div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Certificates;
