interface MultipleMCQInstructionProps {
  numberOfOptions: number;
}

export const MultipleMCQInstruction = ({
  numberOfOptions,
}: MultipleMCQInstructionProps) => {
  const generateOptionsText = (count: number) => {
    if (count <= 0) return "";

    const firstLetter = String.fromCharCode(65); // 65 is ASCII for 'A'
    const lastLetter = String.fromCharCode(65 + count - 1);

    return (
      <span className="font-semibold uppercase">
        {firstLetter}-{lastLetter}
      </span>
    );
  };

  return (
    <div>
      <p>Choose TWO letters, {generateOptionsText(numberOfOptions)}</p>
    </div>
  );
};
