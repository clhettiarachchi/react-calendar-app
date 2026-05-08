/**
 * Returns 35–42 day objects to fill a 7-column monthly grid.
 * Each object: { date: Date, isCurrentMonth: boolean }
 */
export function getMonthDays(year, month) {
  const days = [];

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  // Pad start — days from previous month
  for (let i = 0; i < firstDay.getDay(); i++) {
    const date = new Date(year, month, 1 - (firstDay.getDay() - i));
    days.push({ date, isCurrentMonth: false });
  }

  // Current month days
  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push({ date: new Date(year, month, d), isCurrentMonth: true });
  }

  // Pad end — days from next month to complete the last week
  const remaining = 7 - (days.length % 7);
  if (remaining < 7) {
    for (let i = 1; i <= remaining; i++) {
      days.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
    }
  }

  return days;
}

/**
 * Returns 7 Date objects for the week containing the given date.
 * Week starts on Sunday.
 */
export function getWeekDays(date) {
  const week = [];
  const start = new Date(date);
  start.setDate(date.getDate() - date.getDay()); // rewind to Sunday

  for (let i = 0; i < 7; i++) {
    week.push(
      new Date(start.getFullYear(), start.getMonth(), start.getDate() + i),
    );
  }

  return week;
}

/**
 * Filters events matching a given "YYYY-MM-DD" date string.
 */
export function getEventsForDay(events, dateStr) {
  return events.filter((event) => event.date === dateStr);
}

/**
 * Converts "09:00" to "9:00 AM", "13:30" to "1:30 PM"
 */
export function formatTime(timeStr) {
  const [hourStr, minute] = timeStr.split(":");
  const hour = parseInt(hourStr, 10);
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minute} ${period}`;
}
