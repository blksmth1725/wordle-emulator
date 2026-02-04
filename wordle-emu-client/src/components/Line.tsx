import "@/css/Grid.css";

type GridProps = {
  wl: number;
  guess: string;
  isFinal: boolean;
  solution: string;
};

const Line = (props: GridProps) => {
  const { wl, guess, isFinal, solution } = props;
  const tiles = [];
  const g = guess.toUpperCase();
  const s = solution.toUpperCase();

  // Track which letters have been used for frequency check
  const solutionLetters = s.split("");
  const statuses: string[] = new Array(wl).fill("");

  if (isFinal) {
    // First pass: mark all correct positions (green)
    for (let i = 0; i < wl; i++) {
      const char = g[i];
      if (char === s[i]) {
        statuses[i] = "correct";
        // Remove this letter from available pool
        const idx = solutionLetters.indexOf(char);
        if (idx !== -1) solutionLetters.splice(idx, 1);
      }
    }

    // Second pass: mark close positions (yellow) only if letter still available
    for (let i = 0; i < wl; i++) {
      if (statuses[i] === "") {
        const char = g[i];
        const idx = solutionLetters.indexOf(char);
        if (idx !== -1) {
          statuses[i] = "close";
          solutionLetters.splice(idx, 1);
        } else {
          statuses[i] = "incorrect";
        }
      }
    }
  }

  for (let i = 0; i < wl; i++) {
    const char = g[i] ?? "";
    let className = "tile";

    if (isFinal && statuses[i]) {
      className += ` ${statuses[i]}`;
    }

    tiles.push(
      <div key={i} className={className}>
        {char}
      </div>
    );
  }

  return <div className="line">{tiles}</div>;
};
export default Line;
