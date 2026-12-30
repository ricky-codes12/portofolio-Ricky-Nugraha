import { useState } from "react";
import { Play, Wifi, WifiOff } from "lucide-react";
import { getGameCopy } from "../data/game-copy";
import { Button } from "./ui/button";

function Game({ language }) {
  const copy = getGameCopy(language);
  const [status, setStatus] = useState("idle");
  // The game code is only downloaded when a visitor chooses to play.
  const [Board, setBoard] = useState(null);

  const play = async () => {
    setStatus("loading");
    try {
      const { default: SignalGame } = await import("./SignalGame");
      setBoard(() => SignalGame);
      setStatus("playing");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section className="section game" id="game">
      <div className="game__frame" data-reveal>
        {status === "playing" ? <Board copy={copy} onQuit={() => setStatus("idle")} /> : (
          <div className="game__intro">
            <div>
              <h2>{copy.title}</h2>
              <p>{copy.intro}</p>
              <Button type="button" onClick={play} disabled={status === "loading"}>
                <Play size={18} aria-hidden="true" />{status === "loading" ? copy.loading : copy.play}
              </Button>
              {status === "failed" ? <p className="game__error" role="alert">{copy.failed}</p> : null}
            </div>
            <div className="game__sample" aria-hidden="true">
              {copy.sensors.map((name, index) => (
                <span className={index === 4 ? "is-lost" : ""} key={name}>{index === 4 ? <WifiOff size={24} /> : <Wifi size={24} />}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Game;
