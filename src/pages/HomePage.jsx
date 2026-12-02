import { Link } from "react-router";
import { Trophy } from "lucide-react";
import IconLink from "../components/IconLink";
import Header from "../components/Header/Header";

function HomePage() {
  return (
    <div className="min-h-svh flex flex-col">
      <Header>
        <div className="ml-auto">
          <IconLink to="/trophies" ariaLabel="Trofei">
            <Trophy />
          </IconLink>
        </div>
      </Header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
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
      </main>
    </div>
  );
}

export default HomePage;
