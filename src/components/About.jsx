import { getTranslations } from "../i18n";

function About({ language }) {
  const { about } = getTranslations(language);

  return (
    <section className="section about" id="about">
      <div className="section__head" data-reveal>
        <h2>{about.title}</h2>
      </div>
      <div className="about__content" data-reveal>
        <p>{about.profileText}</p>
        <p>{about.careerText}</p>
      </div>
    </section>
  );
}

export default About;
