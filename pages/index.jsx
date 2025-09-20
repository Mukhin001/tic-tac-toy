import { GameField, GameInfo, GameTitle } from "../components/game";
import { Header } from "../components/header";

const HomePage = () => {
  return (
    <div className="bg-slate-400 min-h-screen">
      <Header />
      <main className="pt-6 mx-auto w-max">
        <GameTitle />
        <GameInfo className="mt-4" />
        <GameField className="mt-6" />
      </main>
    </div>
  );
};

export default HomePage;
