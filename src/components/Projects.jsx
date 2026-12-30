import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getHexaProjects, getProjectCopy } from "../data/hexa-projects";
import { getPortfolioCopy } from "../data/portfolio-copy";
import { getWargaBNHProject } from "../data/warga-bnh";
import { getTranslations } from "../i18n";
import ProjectDetails from "./ProjectDetails";

const projectImages = {
  "https://ims-finance-frontend.vercel.app/": "ims-finance",
  "https://company-profile-teal-eta.vercel.app/": "company-profile",
  "https://bike-sharing-dashboard-qjornwxhtakibwxwqpd9ho.streamlit.app/": "bike-sharing",
  "https://capstone-warisan-nusantara.vercel.app/#/": "warisan-nusantara",
  "https://erp-management-system-five.vercel.app/login": "erp",
};

const toPersonalProject = (project, label) => {
  const src = project.image ?? `/projects/${projectImages[project.demoUrl]}.webp`;
  return { ...project, id: project.title, label, photos: [{ src, caption: project.title }] };
};

function FeaturedProject({ project, category, summary, tech, action, onOpen }) {
  return (
    <article className="featured">
      <button type="button" className="featured__media" data-reveal="image" onClick={onOpen} aria-label={`${action}: ${project.title}`}>
        <img src={project.photos[0].src} alt="" width="1440" height="900" loading="lazy" />
      </button>
      <div className="featured__body" data-reveal>
        <div>
          <h3>{project.title}</h3>
          <p className="featured__category">{category}</p>
        </div>
        <div>
          <p className="featured__summary">{summary}</p>
          <p className="featured__tech">{tech.join(", ")}</p>
          <button type="button" className="text-link" onClick={onOpen}>
            {action}
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

function Projects({ language }) {
  const t = getTranslations(language);
  const copy = getProjectCopy(language);
  const intro = getPortfolioCopy(language);
  const [selected, setSelected] = useState(null);

  const company = getHexaProjects(language).map((project) => ({ ...project, label: intro.company }));
  const simulator = company.find((project) => project.id === "simulator");
  const warga = toPersonalProject(getWargaBNHProject(language), intro.personal);
  const others = [
    ...company.filter((project) => project !== simulator),
    ...t.projects.projects.map((project) =>
      toPersonalProject(project, copy.personal),
    ),
  ];

  return (
    <section className="section projects" id="projects">
      <div className="section__head" data-reveal>
        <h2>{intro.featured}</h2>
        <p>{intro.featuredIntro}</p>
      </div>

      <article className="featured">
        <div className="featured__body" data-reveal>
          <div><h3>AugWork</h3><p className="featured__category">AI Workforce Platform</p></div>
          <div>
            <p className="featured__summary">{language === "id" ? "Kontribusi pengembangan platform AI workforce, automated testing, kualitas kode, CI/CD, dan perbaikan keamanan." : "Contributed to an AI workforce platform through automated testing, code quality, CI/CD and security remediation."}</p>
            <p className="featured__tech">TypeScript, Next.js, Vitest, ESLint, GitHub Actions, Linear, Slack</p>
            <a className="text-link" href="https://augwork.ai/" target="_blank" rel="noreferrer">AugWork <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </article>
      <FeaturedProject
        project={warga}
        category={intro.personal}
        summary={intro.bnh}
        tech={["Next.js", "PostgreSQL", "Tesseract.js"]}
        action={copy.details}
        onOpen={() => setSelected(warga)}
      />
      <FeaturedProject
        project={simulator}
        category={intro.company}
        summary={intro.simulator}
        tech={["SvelteKit", "Go", "MQTT / TCP / HTTP"]}
        action={copy.details}
        onOpen={() => setSelected(simulator)}
      />

      <h3 className="projects__more" data-reveal>{intro.otherProjects}</h3>
      <ul className="project-list">
        {others.map((project) => (
          <li key={project.id} data-reveal>
            <button type="button" onClick={() => setSelected(project)} aria-label={`${copy.details}: ${project.title}`}>
              <span className="project-list__thumb">
                {project.photos.length ? <img src={project.photos[0].src} alt="" loading="lazy" /> : null}
              </span>
              <span className="project-list__title">{project.title}</span>
              <span className="project-list__type">{project.type}</span>
              <span className="project-list__tech">{project.tech.slice(0, 3).join(", ")}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>

      {selected ? (
        <ProjectDetails
          key={selected.id}
          project={selected}
          copy={{ ...copy, outcome: t.projects.outcomeLabel, demo: t.projects.demo }}
          language={language}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </section>
  );
}

export default Projects;
