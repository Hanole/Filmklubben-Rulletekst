const PIPS: Record<number, [number, number][]> = {
  1: [[1, 1]],
  2: [[0, 0], [2, 2]],
  3: [[0, 0], [1, 1], [2, 2]],
  4: [[0, 0], [2, 0], [0, 2], [2, 2]],
  5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]],
  6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]],
};

type Props = { value: number; size?: number };

export function Dice({ value, size = 24 }: Props) {
  return (
    <svg
      className="dice"
      width={size}
      height={size}
      viewBox="0 0 30 30"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="28" height="28" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      {(PIPS[value] ?? []).map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={7 + x * 8} cy={7 + y * 8} r="2.2" fill="currentColor" />
      ))}
    </svg>
  );
}