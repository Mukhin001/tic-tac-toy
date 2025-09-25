import { useState } from "react";
import { useGameState } from "../components/game";
import { Header } from "../components/header";
import { Game } from "../components/game-new";

const HomePage = () => {
  // const [playersCount] = useState(4);
  // const {
  //   cells,
  //   currentMove,
  //   handleCellClick,
  //   nextMove,
  //   winnerSequence,
  //   handlePlayerTimeOver,
  //   winnerSymbol,
  // } = useGameState(playersCount);

  return (
    <HomePageLayot header={<Header></Header>}>
      <Game></Game>
    </HomePageLayot>
  );
};

export default HomePage;

const HomePageLayot = ({ header, children }) => {
  return (
    <div className="bg-slate-400 min-h-screen">
      {header}
      <main className="pt-6 mx-auto w-max">{children}</main>
    </div>
  );
};
