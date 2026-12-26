import { getTranslations } from "../i18n";

function Education({ language }) {
  const { education } = getTranslations(language);

  return (
    <section className="section education" id="education" aria-labelledby="education-title">
      <div className="section__head" data-reveal>
        <h2 id="education-title">{education.title}</h2>
      </div>
      <div className="education__groups">
        {education.groups.map((group) => (
          <div key={group.title} data-reveal>
            <h3>{group.title}</h3>
            <ul className="record-list">
              {group.items.map((item) => (
                <li key={item.institution}>
                  <div>
                    <strong>{item.institution}</strong>
                    <span>{item.detail}</span>
                  </div>
                  <span className="record-list__date">{item.period}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
