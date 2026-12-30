import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { getPortfolioCopy } from "../data/portfolio-copy";

// Drops a small CV character by parachute whenever a CV download link is used.
function CVParachute({ language }) {
  const [drop, setDrop] = useState(null);
  const { cvThanks } = getPortfolioCopy(language);

  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[download][href*="/CV_"]');
      if (!link || event.defaultPrevented) return;
      const rect = link.getBoundingClientRect();
      const width = document.documentElement.clientWidth;
      const top = Math.min(rect.top, window.innerHeight - 290);
      setDrop((current) => ({
        id: (current?.id ?? 0) + 1,
        left: Math.min(Math.max(rect.left + rect.width / 2, 120), width - 120),
        top,
        fall: window.innerHeight - top - 226,
      }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return createPortal(
    <>
      <p className="sr-only" role="status">{drop ? cvThanks : ""}</p>
      {drop ? (
        <div
          className="cv-drop"
          key={drop.id}
          style={{ left: drop.left, top: drop.top, "--fall": `${drop.fall}px` }}
          onAnimationEnd={(event) => { if (event.target === event.currentTarget) setDrop(null); }}
          aria-hidden="true"
        >
          <span className="cv-drop__bubble">{cvThanks}</span>
          <svg className="cv-drop__art" viewBox="0 0 120 170" width="120" height="170">
            <g className="cv-drop__chute">
              <path className="cv-drop__strings" d="M8 52 48 104M40 52 54 104M80 52 66 104M112 52 72 104" />
              <path className="cv-drop__canopy" d="M8 52C8 20 32 4 60 4s52 16 52 48c-6-8-26-8-32 0-6-8-34-8-40 0-6-8-26-8-32 0Z" />
              <path className="cv-drop__stripe" d="M40 52C40 24 50 6 60 4c10 2 20 20 20 48-6-8-34-8-40 0Z" />
            </g>
            <g className="cv-drop__paper">
              <path className="cv-drop__sheet" d="M42 102h26l12 12v44a4 4 0 0 1-4 4H42a4 4 0 0 1-4-4v-52a4 4 0 0 1 4-4Z" />
              <path className="cv-drop__fold" d="M68 102v12h12Z" />
              <g className="cv-drop__eyes"><circle cx="51" cy="126" r="2.8" /><circle cx="67" cy="126" r="2.8" /></g>
              <path className="cv-drop__smile" d="M53 133c2 5 10 5 12 0" />
              <path className="cv-drop__lines" d="M46 146h26M46 153h16" />
            </g>
          </svg>
        </div>
      ) : null}
    </>,
    document.body,
  );
}

export default CVParachute;
