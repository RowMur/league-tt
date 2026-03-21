type Props = {
  date: string;
};

export const DateDisplay = ({ date }: Props) => {
  const asDate = new Date(date);
  return (
    <>
      <span className="sm:hidden">
        {asDate.toLocaleDateString(undefined, {
          day: "2-digit",
          month: "2-digit",
          year: "2-digit",
        })}
      </span>
      <span className="hidden sm:inline">
        {asDate.toLocaleDateString(undefined, {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })}
      </span>
    </>
  );
};
