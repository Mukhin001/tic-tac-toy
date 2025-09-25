// import clsx from "clsx";
// import { Profile } from "../profile";
// import { GAME_SYMBOLS } from "./constants";

// import avatarSrc1 from "./avatars/boy_1.svg";
// import avatarSrc2 from "./avatars/boy_2.svg";
// import avatarSrc3 from "./avatars/man.svg";
// import avatarSrc4 from "./avatars/woman.svg";
// import { GameSymbol } from "./game-symbol";
// import { useEffect, useState } from "react";

// const players = [
//   {
//     id: 1,
//     name: "MukhinOrg",
//     rating: 1080,
//     avatar: avatarSrc1,
//     symbol: GAME_SYMBOLS.cross,
//   },
//   {
//     id: 2,
//     name: "MukhinOrgMukhinOrgMukhinOrg",
//     rating: 1488,
//     avatar: avatarSrc2,
//     symbol: GAME_SYMBOLS.zero,
//   },
//   {
//     id: 3,
//     name: "MukhinOrg",
//     rating: 80,
//     avatar: avatarSrc3,
//     symbol: GAME_SYMBOLS.triangle,
//   },
//   {
//     id: 4,
//     name: "MukhinOrg",
//     rating: 100000080,
//     avatar: avatarSrc4,
//     symbol: GAME_SYMBOLS.square,
//   },
// ];

// export const GameInfo = ({
//   className,
//   playersCount,
//   currentMove,
//   isWinner,
//   onPlayerTimeOver,
// }) => {
//   return (
//     <div
//       className={clsx(
//         className,
//         "bg-white rounded-2xl shadow-md px-8 py-4 grid grid-cols-2 gap-3",
//       )}
//     >
//       {players.slice(0, playersCount).map((player, index) => (
//         <PlayerInfo
//           key={player.id}
//           playerInfo={player}
//           isRight={index % 2 === 1}
//           onTimeOver={() => onPlayerTimeOver(player.symbol)}
//           isTimerRunning={currentMove === player.symbol && !isWinner}
//         />
//       ))}
//     </div>
//   );
// };

// const PlayerInfo = ({ playerInfo, isRight, isTimerRunning, onTimeOver }) => {
//   const [seconds, setSeconds] = useState(12);
//   const minutesString = String(Math.floor(seconds / 60)).padStart(2, "0");
//   const secondsString = String(seconds % 60).padStart(2, "0");
//   const isDanger = seconds < 10;

//   useEffect(() => {
//     if (isTimerRunning) {
//       const interval = setInterval(() => {
//         setSeconds((s) => Math.max(s - 1, 0));
//       }, 1000);

//       return () => {
//         clearInterval(interval);
//         setSeconds(12);
//       };
//     }
//   }, [isTimerRunning]);

//   useEffect(() => {
//     if (seconds === 0) {
//       onTimeOver();
//     }
//   }, [seconds]);

//   const getTimerColor = () => {
//     if (isTimerRunning) {
//       return isDanger ? "text-orange-600" : "text-slate-900";
//     }
//     return "text-slate-200";
//   };

//   return (
//     <div className="flex gap-3 items-center">
//       <div className={clsx("relative", isRight && "order-3")}>
//         <Profile
//           className="w-44"
//           name={playerInfo.name}
//           rating={playerInfo.rating}
//           avatar={playerInfo.avatar}
//         />
//         <div className="w-5 h-5 bg-white rounded-full shadow absolute -left-1 -top-1 flex items-center justify-center">
//           <GameSymbol symbol={playerInfo.symbol} />
//         </div>
//       </div>
//       <div
//         className={clsx("h-[35px] w-[3px] bg-slate-200", isRight && "order-2")}
//       ></div>
//       <div
//         className={clsx(
//           "text-lg font-semibold w-[60px]",
//           isRight && "order-1",
//           getTimerColor(),
//         )}
//       >
//         {minutesString}:{secondsString}
//       </div>
//     </div>
//   );
// };
