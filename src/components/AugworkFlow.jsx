import { useEffect, useRef, useState } from "react";
import { CalendarCheck, Database, MessageSquare, Newspaper, Search } from "lucide-react";

const icons = [Search, Newspaper, MessageSquare, CalendarCheck, Database];
// Steps Ricky has shipped changes to: research, signals and replies.
const CONTRIBUTED = [0, 1, 2];

function AugworkFlow({ copy }) {
  const ref = useRef(null);
  const [selected, setSelected] = useState(2);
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

  return (
    <figure className={`flow${seen ? "" : " flow--idle"}`} ref={ref}>
      <figcaption>{copy.title}</figcaption>
      <div className="flow__steps" role="group" aria-label={copy.title}>
        {copy.steps.map(([name], index) => {
          const Icon = icons[index];
          return (
            <button type="button" className="flow__step" style={{ "--i": index }} aria-pressed={selected === index} onClick={() => setSelected(index)} key={name}>
              <span className="flow__icon"><Icon size={24} aria-hidden="true" /></span>
              <span className="flow__name">{name}</span>
            </button>
          );
        })}
      </div>
      <div className="flow__panels" aria-live="polite">
        {copy.steps.map(([name, text], index) => (
          <div className="flow__panel" data-active={selected === index} key={name}>
            <h4>{name}</h4>
            <p>{text}</p>
            {CONTRIBUTED.includes(index) ? <p className="flow__mine">{copy.mine}</p> : null}
          </div>
        ))}
      </div>
    </figure>
  );
}

export default AugworkFlow;
