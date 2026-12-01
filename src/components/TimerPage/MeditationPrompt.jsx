import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const PROMPTS = [
  "Respira",
  "Rilassa le spalle",
  "Lascia andare",
  "Qui e ora",
  "Ascolta il silenzio",
];
const PROMPT_INTERVAL_MS = 10000;

function MeditationPrompt({ elapsedMs }) {
  const textRef = useRef(null);
  const index = Math.floor(elapsedMs / PROMPT_INTERVAL_MS) % PROMPTS.length;

  useGSAP(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 2.5, ease: "power2.out" },
    );
  }, [index]);

  return (
    <p ref={textRef} className="text-xl text-primary font-bold mb-4">
      {PROMPTS[index]}
    </p>
  );
}

export default MeditationPrompt;
