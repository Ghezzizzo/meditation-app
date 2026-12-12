import NewTrophyRing from "./NewTrophyRing";
import {
  Baby,
  QuestionMark,
  FastForward,
  Lock,
  RotateCcw,
  ChessQueen,
  Trophy,
} from "lucide-react";

// Mappa tra la stringa del JSON e il componente Lucide
const ICON_MAP = {
  baby: Baby,
  trophy: Trophy,
  fastforward: FastForward,
  rotateccw: RotateCcw,
  chessqueen: ChessQueen,
};

const RARITY_STYLES = {
  common: {
    badge: "bg-slate-100 text-slate-700 border-slate-200",
  },
  rare: {
    badge: "bg-blue-50 text-blue-700 border-blue-200",
  },
  epic: {
    badge: "bg-purple-50 text-purple-700 border-purple-200",
  },
  hidden: {
    badge: "bg-amber-50 text-amber-700 border-amber-300",
  },
};

export function TrophyCard({
  title,
  description,
  icon,
  rarity = "common",
  rarityText = "Comune",
  active = false,
  newTrophy = false,
  isHidden = false,
}) {
  const style = RARITY_STYLES[rarity.toLowerCase()] || RARITY_STYLES.common;
  const isSecretLocked = isHidden && !active;

  const IconComponent = isSecretLocked
    ? QuestionMark
    : (typeof icon === "string" ? ICON_MAP[icon.toLowerCase()] : icon) ||
      Trophy;

  if (newTrophy) {
    return <NewTrophyRing title={title} IconComponent={IconComponent} />;
  }

  return (
    <div className="w-32 h-full flex flex-col items-center rounded-2xl bg-background relative">
      <IconComponent
        className={`h-10 w-10 ${active ? "text-primary bg-secondary" : "text-gray-400 bg-gray-200"} rounded-md p-2  absolute -top-5 left-1/2 -translate-x-1/2 ring-2 ring-primary ring-inset`}
        strokeWidth={2}
      />

      <div className="w-full min-h-18 flex flex-1 justify-center items-center rounded-t-lg ring-2 ring-primary bg-primary-light">
        {active ? (
          <h3 className="font-bold text-secondary">{title}</h3>
        ) : (
          <Lock aria-label="Bloccato" className="w-5 h-5  text-secondary" />
        )}
      </div>

      <div className="w-full flex flex-1 flex-col bg-background rounded-b-lg ring-2 ring-primary items-center pb-3">
        <div className="min-h-17 flex justify-center items-center p-2">
          <p className=" font-medium text-xs text-primary-light">
            {isSecretLocked ? (
              <>
                <span aria-hidden={true}>???</span>
                <span className="sr-only">trofeo segreto</span>
              </>
            ) : (
              description
            )}
          </p>
        </div>
        <span
          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${style.badge}`}
        >
          {rarityText}
        </span>
      </div>
    </div>
  );
}
