import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

// The curtain fully covers the screen at COVERED_MS; keep both in step with sections.scss.
const COVERED_MS = 390;
const TOTAL_MS = 900;

const props = {
  "#projects": <><path className="runner__limb" d="M95 66 108 74" /><rect className="runner__prop" x="102" y="50" width="32" height="22" rx="3" /><path className="runner__limb" d="M98 76h40" /></>,
  "#experience": <><path className="runner__limb" d="M95 64 112 72M107 74v-5h12v5" /><rect className="runner__prop" x="96" y="74" width="34" height="24" rx="4" /></>,
  "#skills": <><path className="runner__limb" d="M95 58 106 12M45 58 34 12M14 12h112" /><rect className="runner__prop" x="12" y="0" width="10" height="24" rx="3" /><rect className="runner__prop" x="118" y="0" width="10" height="24" rx="3" /></>,
  "#about": <g className="runner__wave"><path className="runner__limb" d="M95 62 118 34" /><circle className="runner__prop" cx="120" cy="31" r="7" /></g>,
  "#contact": <><path className="runner__limb" d="M95 64 106 66" /><rect className="runner__prop" x="102" y="52" width="34" height="24" rx="3" /><path className="runner__limb" d="m103 54 16 12 16-12" /></>,
};

function MenuTransition({ target, onArrive, onDone }) {
  const arrived = useRef(false);
  const handlers = useRef({ onArrive, onDone });

  const arrive = () => {
    if (arrived.current) return;
    arrived.current = true;
    handlers.current.onArrive(target);
  };

  useEffect(() => {
    const timers = [
      window.setTimeout(() => {
        if (arrived.current) return;
        arrived.current = true;
        handlers.current.onArrive(target);
      }, COVERED_MS),
      window.setTimeout(() => handlers.current.onDone(), TOTAL_MS),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [target]);

  return createPortal(
    <div className="menu-trip" style={{ "--trip": `${TOTAL_MS}ms` }} onPointerDown={() => { arrive(); onDone(); }} aria-hidden="true">
      <div className="menu-trip__curtain" />
      <div className="runner">
        <svg viewBox="0 0 140 140" width="180" height="180">
          <path className="runner__limb runner__leg" d="M61 96 58 114 66 130h8" />
          <path className="runner__limb runner__leg runner__leg--back" d="M79 96 76 114 84 130h8" />
          {target === "#skills" ? null : <path className="runner__limb" d="M45 66 30 78" />}
          <path className="runner__sheet" d="M49 24h30l16 16v54a5 5 0 0 1-5 5H49a5 5 0 0 1-5-5V29a5 5 0 0 1 5-5Z" />
          <path className="runner__fold" d="M79 24v16h16Z" />
          <circle cx="64" cy="55" r="3.6" /><circle cx="83" cy="55" r="3.6" />
          <path className="runner__smile" d="M67 63c2 7 11 7 13 0" />
          <path className="runner__lines" d="M54 80h32M54 88h20" />
          {props[target]}
        </svg>
      </div>
    </div>,
    document.body,
  );
}

export default MenuTransition;
