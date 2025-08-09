import { useState } from "react";
import { useWindowSize } from "react-use";
import clsx from "clsx";
import Header from "./Header";
import Languages from "./Languages";
import { languages } from "./languageData";
import { getRandomWord } from "./utils";
import ReactConfetti from "react-confetti";

function App() {
  const [currWord, setCurrWord] = useState(() => getRandomWord()); // lazy loading
  const [guessedLetters, setGuessedLetters] = useState([]);
  // const stringArr=[...currWord]
  const strArr = Array.from(currWord);
  //static value
  const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const { width, height } = useWindowSize(); // Get window size for confetti
  //derived value
  const wrongGuessLength = guessedLetters.filter(
    (item) => !currWord.includes(item)
  ).length;
  const isGameLost = wrongGuessLength >= languages.length - 1;
  const isGameWon = currWord
    .split("")
    .every((item) => guessedLetters.includes(item.toUpperCase()));
  const isGameOver = isGameWon || isGameLost;
  const isLastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessedLetterIncorrect =
    isLastGuessedLetter && !currWord.includes(isLastGuessedLetter);
  const letters = strArr.map((item, index) => {
    const revealWord = isGameLost || guessedLetters.includes(item);
    const clsname = clsx(
      isGameLost && !guessedLetters.includes(item) && "missed-letter"
    );
    return (
      <span key={index} className={clsname}>
        {revealWord ? item.toLocaleUpperCase() : ""}
      </span>
    );
  });
  // const revealWord = strArr.map((item, index) => {
  //   return <span key={index}>{item.toLocaleUpperCase()}</span>;
  // });
  // Create buttons for each letter in the alphabet
  // and apply styles based on whether the letter is guessed, correct, or wrong.
  // Use clsx to conditionally apply classes based on the letter's state.
  const keys = alphabets.split("").map((item, index) => {
    const isGuessed = guessedLetters.includes(item);
    const isCorrect = isGuessed && currWord.includes(item);
    const isWrong = isGuessed && !currWord.includes(item);
    const classname = clsx({
      correct: isCorrect,
      wrong: isWrong,
    });
    return (
      <button
        disabled={isGameLost || isGameWon}
        aria-disabled={isGameLost}
        aria-label={`letter ${item}`}
        className={classname}
        onClick={() => addLetter(item)}
        key={index}
      >
        {item.toUpperCase()}
      </button>
    );
  });

  function addLetter(item) {
    setGuessedLetters((prev) => {
      // prev.includes(item) ? prev : [...prev, item];
      const lettersSet = new Set(prev);
      lettersSet.add(item);
      return Array.from(lettersSet);
    });
  }

  function resetGame() {
    setCurrWord(getRandomWord());
    setGuessedLetters([]);
    //onClick={() => window.location.reload()}
  }
  return (
    <main>
      <Header
        isLastGuessedLetterIncorrect={isLastGuessedLetterIncorrect}
        isGameOver={isGameOver}
        isGameWon={isGameWon}
        isGameLost={isGameLost}
        wrongGuessLength={wrongGuessLength}
      />
      <Languages wrongGuessLength={wrongGuessLength} />
      <section className="letters"> {letters}</section>
      <section aria-live="polite" role="status" className="sr-only">
        <p>
          {currWord.includes(isLastGuessedLetter)
            ? `Correct! The letter ${isLastGuessedLetter} is in the word.`
            : `Sorry, the letter ${isLastGuessedLetter} is not in the word.`}
        </p>
        You have {7 - wrongGuessLength} attempts left.
        <p>
          Current word:{" "}
          {currWord
            .split("")
            .map((item) => (guessedLetters.includes(item) ? item : "blank"))
            .join("")}
        </p>
      </section>
      <section className="keyboard">{keys}</section>
      {isGameOver && (
        <button className="newgame" onClick={resetGame}>
          New Game
        </button>
      )}
      {isGameWon && <ReactConfetti width={width} height={height} numberOfPieces={2000}/>}
    </main>
  );
}

export default App;
