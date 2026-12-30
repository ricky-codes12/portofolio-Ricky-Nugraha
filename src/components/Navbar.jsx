import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Moon, Sun } from "lucide-react";
import { getTranslations } from "../i18n";
import MenuTransition from "./MenuTransition";

function LanguageFlag({ language }) {
  if (language === "zh") {
    return (
      <svg className="language-flag" viewBox="0 0 60 36" aria-hidden="true">
        <rect width="60" height="36" fill="#de2910" />
        <path d="m12 6 1.8 5.5h5.8L15 14.9l1.8 5.5-4.8-3.4-4.8 3.4L9 14.9l-4.7-3.4h5.8Z" fill="#ffde00" transform="scale(.58) translate(7 2)" />
      </svg>
    );
  }

  if (language === "ar") {
    return (
      <svg className="language-flag" viewBox="0 0 60 36" aria-hidden="true">
        <rect width="60" height="36" fill="#006c35" />
        <path d="M15 24h30" stroke="#fff" strokeWidth="2" />
        <path d="M21 13h18" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (language === "en") {
    return (
      <svg className="language-flag" viewBox="0 0 60 36" aria-hidden="true">
        <rect width="60" height="36" fill="#012169" />
        <path d="M0 0 60 36M60 0 0 36" stroke="#fff" strokeWidth="8" />
        <path d="M0 0 60 36M60 0 0 36" stroke="#c8102e" strokeWidth="4" />
        <path d="M30 0v36M0 18h60" stroke="#fff" strokeWidth="12" />
        <path d="M30 0v36M0 18h60" stroke="#c8102e" strokeWidth="7" />
      </svg>
    );
  }

  return (
    <svg className="language-flag" viewBox="0 0 60 36" aria-hidden="true">
      <rect width="60" height="18" fill="#e70011" />
      <rect y="18" width="60" height="18" fill="#fff" />
    </svg>
  );
}

const languageOptions = [
  { code: "id", label: "Indonesia" },
  { code: "en", label: "English" },
  { code: "zh", label: "中文" },
  { code: "ar", label: "العربية" },
];

function Navbar({ theme, onToggleTheme, language, onChangeLanguage }) {
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [trip, setTrip] = useState(null);
  const languageRef = useRef(null);
  const t = getTranslations(language);

  useEffect(() => {
    const closeLanguageMenu = (event) => {
      if (!languageRef.current?.contains(event.target)) setLanguageOpen(false);
    };

    document.addEventListener("pointerdown", closeLanguageMenu);
    return () => document.removeEventListener("pointerdown", closeLanguageMenu);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const openSection = (event, link) => {
    // Desktop links and reduced motion keep the normal anchor behaviour.
    if (!open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(false);
      return;
    }
    event.preventDefault();
    event.stopPropagation(); // Lenis would otherwise start its own scroll.
    if (!trip) setTrip(link);
  };

  const arrive = (link) => {
    setOpen(false);
    const section = document.querySelector(link);
    section?.scrollIntoView({ behavior: "instant", block: "start" });
    window.history.pushState(null, "", link);
  };

  const menus = [
    { name: t.nav.projects, link: "#projects" },
    { name: t.nav.experience, link: "#experience" },
    { name: t.nav.skills, link: "#skills" },
    { name: t.nav.about, link: "#about" },
    { name: t.nav.contact, link: "#contact" },
  ];

  return (
    <header className="navbar">
      <a className="navbar__logo" href="#home" aria-label={t.nav.home}>
        Ricky Nugraha
      </a>

      <nav className={`navbar__menu${open ? " active" : ""}${trip ? " navbar__menu--instant" : ""}`}>
        {menus.map((menu, index) => (
          <a
            key={menu.name}
            href={menu.link}
            style={{ "--i": index }}
            onClick={(event) => openSection(event, menu.link)}
          >
            {menu.name}
          </a>
        ))}
      </nav>

      <div className="navbar__actions">
        <div className="navbar__language-picker" ref={languageRef}>
          <button
            className="navbar__theme navbar__language"
            type="button"
            aria-label={t.nav.toggleLanguage}
            aria-haspopup="listbox"
            aria-expanded={languageOpen}
            onClick={() => setLanguageOpen((value) => !value)}
          >
            <LanguageFlag language={language} />
            <ChevronDown className={languageOpen ? "is-open" : ""} size={14} />
          </button>

          {languageOpen ? (
            <div className="navbar__language-menu" role="listbox" aria-label={t.nav.language}>
              {languageOptions.map((option) => (
                <button
                  type="button"
                  role="option"
                  aria-selected={language === option.code}
                  className={language === option.code ? "active" : ""}
                  onClick={() => {
                    onChangeLanguage(option.code);
                    setLanguageOpen(false);
                  }}
                  key={option.code}
                >
                  <LanguageFlag language={option.code} />
                  <span>{option.label}</span>
                  {language === option.code ? <Check size={16} /> : null}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <button
          className="navbar__theme"
          type="button"
          aria-label={theme === "dark" ? t.nav.light : t.nav.dark}
          onClick={onToggleTheme}
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button
          className="navbar__toggle"
          type="button"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="burger" aria-hidden="true"><span /><span /><span /></span>
        </button>
      </div>
      {trip ? <MenuTransition target={trip} onArrive={arrive} onDone={() => setTrip(null)} /> : null}
    </header>
  );
}

export default Navbar;
