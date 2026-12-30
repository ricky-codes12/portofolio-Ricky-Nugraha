import { getTranslations } from "../i18n";

const CORE_GROUPS = 3;

function Skills({ language }) {
  const t = getTranslations(language);

  return (
    <section className="section skills" id="skills">
      <div className="section__head" data-reveal>
        <h2>{t.nav.skills}</h2>
      </div>

      <div className="skills__groups">
        {[...t.skills.groups, { title: language === 'id' ? 'Kolaborasi & Manajemen Proyek' : 'Collaboration & Project Management', items: ['Linear', 'Slack'] }].map((group, index) => (
          <div className={`skills__group${index < CORE_GROUPS ? " skills__group--core" : ""}`} key={group.title} data-reveal>
            <h3>{group.title}</h3>
            <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
