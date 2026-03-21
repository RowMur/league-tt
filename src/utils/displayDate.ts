export const displayDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString();
};
