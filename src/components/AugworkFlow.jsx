import { useEffect, useRef, useState } from "react";
import { CalendarCheck, MessageSquare, ShieldCheck, Users } from "lucide-react";

// Illustrates the permission check Ricky added before the agent offers meeting times.
function AugworkFlow({ copy }) {
  const ref = useRef(null);
  const [allowed, setAllowed] = useState(true);
  const [run, setRun] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const choose = (value) => {
    setAllowed(value);
    setRun((current) => current + 1);
  };

  return (
    <figure className={`flow${seen ? "" : " flow--idle"}`} data-allowed={allowed} ref={ref}>
      <div className="flow__switch" role="group" aria-label={copy.check}>
        <button type="button" aria-pressed={allowed} onClick={() => choose(true)}>{copy.allowed}</button>
        <button type="button" aria-pressed={!allowed} onClick={() => choose(false)}>{copy.refused}</button>
      </div>

      <div className="flow__stage" key={run}>
        <div className="flow__node flow__node--reply"><MessageSquare size={20} aria-hidden="true" /><span>{copy.reply}</span></div>
        <span className="flow__line" aria-hidden="true" />
        <div className="flow__node flow__node--check"><ShieldCheck size={22} aria-hidden="true" /><span>{copy.check}</span></div>
        <div className="flow__branch" aria-hidden="true">
          {[false, true].map((active) => (
            <span className={active ? "flow__path flow__path--active" : "flow__path"} key={String(active)}>
              {["wide", "tall"].map((shape) => (
                <svg className={`flow__svg flow__svg--${shape}`} viewBox="0 0 100 100" preserveAspectRatio="none" key={shape}>
                  {(active ? [allowed] : [true, false]).map((top) => (
                    <path
                      key={String(top)}
                      vectorEffect="non-scaling-stroke"
                      d={shape === "wide" ? `M0 50 C50 50 50 ${top ? 22 : 78} 100 ${top ? 22 : 78}` : `M50 0 C50 50 ${top ? 25 : 75} 50 ${top ? 25 : 75} 100`}
                    />
                  ))}
                </svg>
              ))}
            </span>
          ))}
        </div>
        <div className="flow__ends">
          <div className={`flow__node flow__node--end${allowed ? " is-active" : ""}`}><CalendarCheck size={20} aria-hidden="true" /><span>{copy.sent}</span></div>
          <div className={`flow__node flow__node--end${allowed ? "" : " is-active"}`}><Users size={20} aria-hidden="true" /><span>{copy.sales}</span></div>
        </div>
      </div>

      <figcaption>{copy.caption}</figcaption>
      <p className="sr-only" aria-live="polite">{run ? (allowed ? copy.sent : copy.sales) : ""}</p>
    </figure>
  );
}

export default AugworkFlow;
