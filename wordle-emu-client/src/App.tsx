import { useState, useEffect } from "react";
import Line from "./components/Line.tsx";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(false);
  const [solution, setSolution] = useState("");
  const [guesses, setGuesses] = useState(Array(6).fill(null));
  const [currentGuess, setCurrentguess] = useState("");
  const [isGameOver, setIsGameOver] = useState(false);

  const WORD_LENGTH = 5;
  const resetGame = async () => {
    setGuesses(Array(6).fill(null));
    setCurrentguess("");
    setIsGameOver(false);

    // Fetch a new word
    const response = await axios.get("http://localhost:8080/");
    const words = await response.data;
    const randomWord = words[Math.floor(Math.random() * words.length)];
    setSolution(randomWord);
  };

  useEffect(() => {
    const handleType = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (isGameOver) {
        return;
      }
      if (event.key === "Enter") {
        if (currentGuess.length !== 5) {
          return;
        }

        // Check if correct BEFORE clearing the guess (ensure lowercase comparison)
        const isCorrect = solution.toLowerCase() === currentGuess.toLowerCase();

        setGuesses((prev) => {
          const next = [...prev];
          const idx = next.findIndex((v) => v == null);
          if (idx !== -1) next[idx] = currentGuess;
          return next;
        });

        if (isCorrect) {
          setIsGameOver(true);
          setCurrentguess("");

          toast.success(
            `Good job! ${solution.toUpperCase()} was the word we were looking for!`,
            {
              duration: 3000,
            }
          );
          // Reset the game after a delay
          setTimeout(() => {
            resetGame();
          }, 3000);
        } else {
          setCurrentguess("");
        }
        return;
      }

      if (event.key === "Backspace") {
        setCurrentguess((prev) => prev.slice(0, -1));
        return;
      }
      if (!/^[a-zA-Z]$/.test(event.key)) return;
      if (currentGuess.length >= WORD_LENGTH) {
        return;
      }

      setCurrentguess((prev) => prev + event.key.toLowerCase());
    };
    window.addEventListener("keydown", handleType);
    return () => window.removeEventListener("keydown", handleType);
  }, [currentGuess, isGameOver, solution]);

  useEffect(() => {
    const fetchWord = async () => {
      const response = await axios.get("http://localhost:8080/");
      const words = await response.data;
      const randomWord = words[Math.floor(Math.random() * words.length)];
      setSolution(randomWord);
      setLoading(false);
    };
    fetchWord();
  }, []);

  if (loading) return <p>...Loading</p>;

  return (
    <>
      <Toaster position="top-center" />
      <div>
        <div>
          {guesses.map((guess, i) => {
            const isCurrentGuess =
              i === guesses.findIndex((val) => val == null);
            return (
              <Line
                key={i}
                guess={isCurrentGuess ? currentGuess : guess ?? ""}
                wl={WORD_LENGTH}
                isFinal={!isCurrentGuess && guess !== null}
                solution={solution}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
