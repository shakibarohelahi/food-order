export const getWeekDays = () => {
  const today = new Date();
  const persianIndex = (today.getDay() + 1) % 7;
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - persianIndex);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);

    return {
      name: d.toLocaleDateString("fa-IR", { weekday: "long" }),
      date: d.toLocaleDateString("fa-IR", { day: "numeric" }),
      isToday: d.toDateString() === today.toDateString(),
      disabled: d.getDay() === 4 || d.getDay() === 5,
      iso: d.toISOString().slice(0, 10),
    };
  });
};
