import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";

import profile from "../assets/profile.webp";
import { getPortfolioCopy } from "../data/portfolio-copy";
import { getTranslations } from "../i18n";
import CVPicker from "./CVPicker";
import SocialLinks from "./SocialLinks";
import { Button } from "./ui/button";

function Hero({ language }) {
  const heroRef = useRef(null);
  const t = getTranslations(language);
  const copy = getPortfolioCopy(language);

  useEffect(() => {
    const media = gsap.matchMedia(heroRef);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from(".hero__line > span", { yPercent: 110, duration: 1, stagger: 0.12 })
        .from(".hero__photo", { clipPath: "inset(100% 0% 0% 0% round 20px)", duration: 1.1 }, 0.15)
        .from(".hero__photo img", { scale: 1.2, duration: 1.4 }, 0.15)
        .from(".hero__intro > *", { y: 18, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.45);
    });
    return () => media.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <h1 className="hero__name" dir="ltr">
        <span className="hero__line"><span>Ricky</span></span>{" "}
        <span className="hero__line"><span>Nugraha</span></span>
      </h1>

      <div className="hero__photo">
        <img src={profile} alt="Ricky Nugraha" width="1200" height="1600" fetchPriority="high" />
      </div>

      <div className="hero__intro">
        <p className="hero__role">{copy.role}</p>
        <p className="hero__desc">{copy.description}</p>
        <div className="hero__actions">
          <Button as="a" href="#projects">
            {t.hero.viewProjects}
            <ArrowDown size={18} aria-hidden="true" />
          </Button>
          <CVPicker label={t.hero.viewCV} downloadLabel={t.hero.downloadCV} />
        </div>
        <div className="hero__foot">
          <span>{t.hero.location}</span>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}

export default Hero;
