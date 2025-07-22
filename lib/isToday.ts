export const isToday = (freeDate: Date) => {
  const today = new Date();

  const isToday =
    freeDate.getDate() == today.getDate() &&
    freeDate.getMonth() == today.getMonth() &&
    freeDate.getFullYear() == today.getFullYear();
  return isToday;
};
