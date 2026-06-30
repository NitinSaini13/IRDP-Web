export const formatLastActivity = (dateString) => {
  const activityDate = new Date(dateString);
  const today = new Date();

  // Remove time for accurate day comparison
  activityDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const difference =
    (today - activityDate) / (1000 * 60 * 60 * 24);

  if (difference === 0) return "Today";

  if (difference === 1) return "Yesterday";

  return `${difference} days ago`;
};