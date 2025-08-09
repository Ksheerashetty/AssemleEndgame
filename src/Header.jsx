import clsx from "clsx";
import { getFarewellText } from "./utils";
import { languages } from "./languageData";

export default function Header({
  isGameOver,
  isGameWon,
  isLastGuessedLetterIncorrect,
  isGameLost,
  wrongGuessLength,
}) {
  function renderGameStatus() {
    if (!isGameOver && isLastGuessedLetterIncorrect) {
      return (
        <p className="farewell">
          {getFarewellText(languages[wrongGuessLength - 1].name)}
        </p>
      );
    }
    if (isGameWon) {
      return (
        <>
          <h2>You win!</h2>
          <p>Well done! 🎉</p>
        </>
      );
    }
    if (isGameLost) {
      return (
        <>
          <h2>Game over!</h2>
          <p>You lose! Better start learning Assembly 😭</p>
        </>
      );
    }
    return null;
  }
  return (
    <main>
      <header>
        <h1>Assemble: Endgame</h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>
      <div
        aria-live="polite"
        role="status"
        className={clsx("status", {
          "status-lost": isGameOver && !isGameWon,
          "status-won": isGameOver && isGameWon,
          farewell: !isGameOver && isLastGuessedLetterIncorrect,
        })}
      >
        {renderGameStatus()}
      </div>
    </main>
  );
}
