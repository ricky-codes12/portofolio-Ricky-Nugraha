import { createPortal } from "react-dom";
import { Send } from "lucide-react";

import { FLIGHT_MS } from "../lib/flight";

function PlaneFlight({ path, returning, onDone }) {
  return createPortal(
    <div className={`plane-flight${returning ? " plane-flight--back" : ""}`} style={{ "--flight": `${FLIGHT_MS}ms` }} aria-hidden="true">
      <svg><path d={path} pathLength="1" /></svg>
      <span className="plane-flight__plane" style={{ offsetPath: `path("${path}")` }} onAnimationEnd={onDone}><Send size={26} /></span>
    </div>,
    document.body,
  );
}

export default PlaneFlight;
