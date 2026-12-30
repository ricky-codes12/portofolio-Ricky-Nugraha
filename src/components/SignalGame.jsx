import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { RotateCcw, Wifi, WifiOff } from "lucide-react";
import { createGame, gameReducer, ROUND_MS } from "../lib/signalGame";
import { Button } from "./ui/button";

const BEST_KEY = "portfolio-signal-best";
const readBest = () => {
  try { return Number(localStorage.getItem(BEST_KEY)) || 0; } catch { return 0; }
};

function SignalGame({ copy, onQuit }) {
  const [game, dispatch] = useReducer(gameReducer, undefined, createGame);
  const [previousBest, setPreviousBest] = useState(readBest);
  const board = useRef(null);
  const again = useRef(null);

  useEffect(() => { board.current?.focus({ preventScroll: true }); }, []);

  useEffect(() => {
    if (game.done) return undefined;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      // Clamping pauses the round while the tab is hidden.
      dispatch({ type: "tick", delta: Math.min(100, Math.max(0, now - last)), random: Math.random() });
      last = now;
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [game.done]);

  useEffect(() => {
    if (!game.done) return;
    again.current?.querySelector("button")?.focus({ preventScroll: true });
    if (game.score <= previousBest) return;
    try { localStorage.setItem(BEST_KEY, String(game.score)); } catch { /* Best score is optional. */ }
  }, [game.done, game.score, previousBest]);

  const tap = useCallback((index) => dispatch({ type: "tap", index }), []);

  const restart = () => {
    setPreviousBest(readBest());
    dispatch({ type: "reset" });
    board.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (event) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const index = Number(event.key) - 1;
    if (index >= 0 && index < game.sensors.length) tap(index);
  };

  return (
    <div className="signal" ref={board} tabIndex={-1} onKeyDown={onKeyDown} role="group" aria-label={copy.title}>
      <div className="signal__bar" aria-hidden="true"><span style={{ transform: `scaleX(${1 - game.elapsed / ROUND_MS})` }} /></div>
      <dl className="signal__stats">
        <div><dt>{copy.score}</dt><dd>{game.score}</dd></div>
        <div><dt>{copy.missed}</dt><dd>{game.missed}</dd></div>
        <div><dt>{copy.time}</dt><dd>{Math.ceil((ROUND_MS - game.elapsed) / 1000)}</dd></div>
      </dl>

      <div className="signal__stage">
        <div className="signal__grid" inert={game.done}>
          {game.sensors.map((sensor, index) => {
            const lost = sensor.left > 0;
            const Icon = lost ? WifiOff : Wifi;
            return (
              <button
                type="button"
                className={`signal__sensor${lost ? " is-lost" : ""}`}
                key={copy.sensors[index]}
                aria-label={`${copy.sensors[index]}, ${lost ? copy.lost : copy.online}`}
                onPointerDown={(event) => { if (event.button === 0) tap(index); }}
                onClick={(event) => { if (event.detail === 0) tap(index); }}
              >
                {sensor.event ? <span className={`signal__flash signal__flash--${sensor.event}`} key={sensor.hits} aria-hidden="true" /> : null}
                <Icon size={28} aria-hidden="true" />
                <span>{copy.sensors[index]}</span>
                <span className="signal__left" aria-hidden="true"><span style={{ transform: `scaleX(${lost ? sensor.left / sensor.total : 0})` }} /></span>
              </button>
            );
          })}
        </div>

        {game.done ? (
          <div className="signal__result" role="status">
            <p className="signal__score">{game.score}</p>
            <p>{game.score > previousBest ? copy.newBest : `${copy.best}: ${previousBest}`}</p>
            <div ref={again}><Button type="button" onClick={restart}><RotateCcw size={18} aria-hidden="true" />{copy.again}</Button></div>
          </div>
        ) : null}
      </div>
      <button type="button" className="signal__quit" onClick={onQuit}>{copy.quit}</button>
    </div>
  );
}

export default SignalGame;
