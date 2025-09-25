// import { useState } from "react";
// import { SYMBOL_0, SYMBOL_X } from "./constans";

// export const useGameState = () => {
//   const [cells, setCells] = useState([
//     null,
//     null,
//     null,
//     null,
//     null,
//     null,
//     null,
//     null,
//     null,
//   ]);
//   const [currentStep, setCurrentStep] = useState(SYMBOL_0);
//   const [winnerSequence, setWinnerSequence] = useState();

//   const computerWinner = (cells) => {
//     const lines = [
//       [0, 1, 2],
//       [3, 4, 5],
//       [6, 7, 8],
//       [0, 3, 6],
//       [1, 4, 7],
//       [2, 5, 8],
//       [0, 4, 8],
//       [2, 4, 6],
//     ];

//     for (let i = 0; i < lines.length; i++) {
//       const [a, b, c] = lines[i];
//       if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
//         return [a, b, c];
//       }
//     }
//   };

//   const handleCellClick = (index) => {
//     if (cells[index] || winnerSequence) return;

//     const cellsCopy = cells.slice();
//     cellsCopy[index] = currentStep;

//     const winner = computerWinner(cellsCopy);

//     setCells(cellsCopy);
//     setCurrentStep(currentStep === SYMBOL_0 ? SYMBOL_X : SYMBOL_0);
//     setWinnerSequence(winner);
//   };

//   const winnerSymbol = winnerSequence ? cells[winnerSequence[0]] : null;
//   const isDraw = !winnerSequence && cells.every((e) => e !== null);

//   const handleResetGameClick = () => {
//     setWinnerSequence(undefined);
//     setCurrentStep(SYMBOL_0);
//     setCells(Array.from({ length: 9 }, () => null));
//   };

//   return {
//     cells,
//     currentStep,
//     winnerSequence,
//     handleCellClick,
//     winnerSymbol,
//     isDraw,
//     handleResetGameClick,
//   };
// };
