interface SingleMCQInstructionProps {
  numberOfOptions: number;
}

export const SingleMCQInstruction = ({
  numberOfOptions,
}: SingleMCQInstructionProps) => {
  const generateOptionsText = (count: number) => {
    if (count <= 0) return "";

    const letters = Array.from(
      { length: count },
      (_, i) => String.fromCharCode(65 + i), // 65 is ASCII for 'A'
    );

    if (count === 1) {
      return <span className="font-semibold uppercase">{letters[0]}</span>;
    }

    if (count === 2) {
      return (
        <>
          <span className="font-semibold uppercase">{letters[0]}</span> or{" "}
          <span className="font-semibold uppercase">{letters[1]}</span>
        </>
      );
    }

    // For 3 or more options
    const lastLetter = letters[letters.length - 1];
    const otherLetters = letters.slice(0, -1);

    return (
      <>
        <span className="font-semibold uppercase">
          {otherLetters.join(", ")}
        </span>{" "}
        or <span className="font-semibold uppercase">{lastLetter}</span>
      </>
    );
  };

  return (
    <div>
      <p>Choose the correct letter {generateOptionsText(numberOfOptions)}</p>
    </div>
  );
};
