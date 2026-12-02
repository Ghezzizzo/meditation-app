import { House, VolumeOff, Volume2 } from "lucide-react";
import { useState, useEffect, useRef, useContext } from "react";
import IdleControls from "../components/TimerPage/IdleControls";
import MeditationControls from "../components/TimerPage/MeditationControls";
import FinishControls from "../components/TimerPage/FinishControls";
import PauseControls from "../components/TimerPage/PauseControls";
import Timer from "../components/TimerPage/Timer";
import IconLink from "../components/IconLink";
import Header from "../components/Header/Header";
import Result from "../components/TimerPage/Result";
import DurationPicker from "../components/TimerPage/DurationPicker";
import MeditationPrompt from "../components/TimerPage/MeditationPrompt";
import { minToMs } from "../utils/time";
import { createSession } from "../utils/sessions";
import { MeditationAppContext } from "../context/MeditationAppContext";
import IconButton from "../components/IconButton";

const DEFAULT_DURATION = minToMs(5);

function TimerPage() {
  const [phase, setPhase] = useState("Idle");
  const [elapsedMs, setElapsedMs] = useState(0);
  const [restart, setRestart] = useState(0);
  const [pause, setPause] = useState(0);
  const [durationMs, setDurationMs] = useState(DEFAULT_DURATION);
  const [isMuted, setIsMuted] = useState(false);

  const startTimeRef = useRef(null);
  const rainRef = useRef(null);
  const sessionRef = useRef({ phase: "Idle", session: {} });
  const { addSession } = useContext(MeditationAppContext);

  useEffect(() => {
    const audio = rainRef.current;
    if (!audio) return;

    if (phase === "Meditation" && !isMuted) {
      audio.volume = 0.4;
      audio.play().catch((err) => {
        console.warn("Audio bloccato:", err);
      });
    } else {
      audio.pause();
    }
  }, [phase, isMuted]);

  useEffect(() => {
    if (phase !== "Meditation") return;

    const id = setInterval(() => {
      const currentElapsed = Date.now() - startTimeRef.current;

      if (currentElapsed >= durationMs) {
        clearInterval(id);
        setElapsedMs(durationMs);
        addSession(
          createSession({ durationMs, elapsedMs: durationMs, restart, pause }),
        );
        setPhase("Finish");
      } else {
        setElapsedMs(currentElapsed);
      }
    }, 100);

    return () => clearInterval(id);
  }, [phase, durationMs, pause, restart, addSession]);

  useEffect(() => {
    sessionRef.current = {
      phase,
      session: createSession({ durationMs, elapsedMs, restart, pause }),
    };
  }, [durationMs, elapsedMs, restart, pause, phase]);

  useEffect(() => {
    return () => {
      const currentPhase = sessionRef.current.phase;
      if (currentPhase === "Meditation" || currentPhase === "Pause") {
        addSession(sessionRef.current.session);
      }
    }; // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Omit `addSession` to trigger only on unmount; safe because it uses `setSessions(prev => ...)` to access the latest state.

  function handlePause() {
    setPause((prev) => prev + 1);
    setPhase("Pause");
  }

  function handleFinish() {
    addSession(createSession({ durationMs, elapsedMs, restart, pause }));
    setPhase("Finish");
  }

  function handleStart() {
    startTimeRef.current = Date.now() - elapsedMs;
    setPhase("Meditation");
  }

  function handleNewTimer() {
    setElapsedMs(0);
    setPause(0);
    setRestart(0);
    setDurationMs(DEFAULT_DURATION);
    setPhase("Idle");
  }

  function handleRestart() {
    startTimeRef.current = Date.now();
    setRestart((prev) => prev + 1);
    setElapsedMs(0);
    setPause(0);
    setPhase("Meditation");
  }

  function showPhase() {
    switch (phase) {
      case "Idle":
        return (
          <div className="flex flex-col">
            <DurationPicker onSelect={setDurationMs} value={durationMs} />
            <IdleControls onStart={handleStart} />
          </div>
        );
      case "Meditation":
        return (
          <div className="flex flex-col">
            <MeditationPrompt elapsedMs={elapsedMs} />
            <Timer durationMs={durationMs} elapsedMs={elapsedMs} />
            <MeditationControls
              onPause={handlePause}
              onRestart={handleRestart}
            />
          </div>
        );
      case "Pause":
        return (
          <div className="flex flex-col">
            <p className="text-xl text-primary font-bold mb-4">Pausa</p>
            <Timer durationMs={durationMs} elapsedMs={elapsedMs} />
            <PauseControls onResume={handleStart} onEnd={handleFinish} />
          </div>
        );
      case "Finish":
        return (
          <div className="flex flex-col">
            <Result
              durationMs={durationMs}
              elapsedMs={elapsedMs}
              pause={pause}
              restart={restart}
            />
            <FinishControls onNewTimer={handleNewTimer} />
          </div>
        );
      default:
        return (
          <div>
            <h1>Fase sconosciuta</h1>
          </div>
        );
    }
  }

  return (
    <div className="min-h-svh flex flex-col">
      <audio ref={rainRef} src="/media/rain.mp3" loop preload="auto" />
      <Header>
        <div>
          <IconLink to="/" ariaLabel="Home" border={false}>
            <House />
          </IconLink>
        </div>
        <div className="ml-auto">
          <IconButton
            onClick={() => setIsMuted((prev) => !prev)}
            ariaPressed={isMuted}
            ariaLabel="Volume spento"
            border={false}
          >
            {isMuted ? <VolumeOff /> : <Volume2 />}
          </IconButton>
        </div>
      </Header>
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        {showPhase()}
      </main>
    </div>
  );
}

export default TimerPage;
