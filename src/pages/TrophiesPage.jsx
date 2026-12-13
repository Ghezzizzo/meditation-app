import { useContext } from "react";
import { isTrophyUnlocked } from "../utils/trophyRules";
import { MeditationAppContext } from "../context/MeditationAppContext";
import { TrophyCard } from "../components/TrophyCard";
import { House } from "lucide-react";
import IconLink from "../components/IconLink";
import Layout from "../components/Layout";

function TrophiesPage() {
  const { sessions, trophies, loading, error } =
    useContext(MeditationAppContext);

  const homeButton = (
    <IconLink to="/" ariaLabel="Home" border={false}>
      <House />
    </IconLink>
  );

  let content;
  if (loading)
    content = (
      <p
        role="status"
        className="mt-12 text-xl text-primary font-bold tracking-tight sm:text-2xl"
      >
        Caricamento trofei…
      </p>
    );
  else if (error)
    content = (
      <p
        role="alert"
        className="mt-12 text-2xl text-primary font-bold tracking-tight sm:text-4xl"
      >
        {error}
      </p>
    );
  else
    content = (
      <ul className="flex w-full flex-wrap justify-center gap-6 mt-6">
        {trophies.map((trophy) => (
          <li key={trophy.id}>
            <TrophyCard
              title={trophy.title}
              description={trophy.description}
              icon={trophy.icon}
              rarity={trophy.rarity}
              rarityText={trophy.rarityText}
              active={isTrophyUnlocked(trophy, sessions)}
              isHidden={trophy.isHidden}
            />
          </li>
        ))}
      </ul>
    );

  return (
    <Layout left={homeButton} centered={false}>
      <h1 className=" text-4xl text-primary font-bold tracking-tight sm:text-6xl">
        Trofei
      </h1>
      {content}
    </Layout>
  );
}

export default TrophiesPage;
