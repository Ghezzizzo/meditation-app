import { Link } from "react-router";
import { Trophy } from "lucide-react";
import IconLink from "../components/IconLink";
import Layout from "../components/Layout";

function HomePage() {
  const trophyButton = (
    <IconLink to="/trophies" ariaLabel="Trofei">
      <Trophy />
    </IconLink>
  );

  return (
    <Layout right={trophyButton}>
      <h1 className="text-4xl text-primary font-bold tracking-tight sm:text-6xl">
        Meditiamo
      </h1>
      <p className="mt-4 max-w-xl text-lg ">
        Una semplice app che conta il tempo trascorso a meditare
      </p>
      <Link
        to="/timer"
        className="mt-8 rounded-lg bg-secondary px-6 py-3 font-medium transition hover:bg-secondary-light"
      >
        Medita
      </Link>
    </Layout>
  );
}

export default HomePage;
