import { ChevronDown } from "lucide-react";
import { getPortfolioCopy } from "../data/portfolio-copy";
import { getTranslations } from "../i18n";

const getPoints = (item) => item.points || item.desc.split(/(?<=[.!?])\s+|(?<=。)/u).filter(Boolean);

function Points({ items }) {
  return <ul className="job__points">{items.map((point) => <li key={point}>{point}</li>)}</ul>;
}

function Experience({ language }) {
  const t = getTranslations(language);
  const { more, present, contract } = getPortfolioCopy(language);
  // Source data runs oldest first; recruiters need the current role first.
  const jobs = [...t.experience.items].reverse();

  return (
    <section className="section experience" id="experience">
      <div className="section__head" data-reveal>
        <h2>{t.nav.experience}</h2>
      </div>

      <ol className="experience__list">
        {jobs.map((job, index) => {
          const points = getPoints(job);
          const visible = index === 0 ? 3 : 2;
          const rest = points.slice(visible);

          return (
            <li className={`job${index === 0 ? " job--current" : ""}`} key={`${job.period}-${job.role}`} data-reveal>
              <div className="job__meta">
                <span>{job.period.replace("Present", present)}</span>
                <span>{job.company}{job.contract ? ` (${contract})` : ""}</span>
              </div>
              <div className="job__content">
                <h3>{job.role}</h3>
                <Points items={points.slice(0, visible)} />
                {rest.length ? (
                  <details className="job__more">
                    <summary aria-label={`${more}: ${job.role}`}>
                      {more}
                      <ChevronDown size={16} aria-hidden="true" />
                    </summary>
                    <Points items={rest} />
                  </details>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default Experience;
