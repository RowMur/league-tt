import { Set } from "@/modules/data/types";

type Props = {
  set: Set;
};

export const SetDisplay = ({ set }: Props) => {
  const isWin = set.for > set.against;
  return (
    <span
      className={`inline-block min-w-[7ch] ${isWin ? "win" : set.against > set.for ? "loss" : ""}`}
    >
      {set.for} - {set.against}
    </span>
  );
};
