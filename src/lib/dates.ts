import { DateRange, DateRangeParams } from "@/src/types/umami";

export function getDateRangeParams(range: DateRange): DateRangeParams {
  const now = new Date();
  const endAt = now.getTime();

  const startOfDay = (date: Date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  switch (range) {
    case "today":
      return { startAt: startOfDay(now).getTime(), endAt };

    case "24h": {
      const dayAgo = new Date(now);
      dayAgo.setHours(dayAgo.getHours() - 24);
      return { startAt: dayAgo.getTime(), endAt };
    }

    case "thisWeek": {
      const startOfWeek = new Date(now);
      const day = startOfWeek.getDay();
      const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1); // Adjust for Monday start
      startOfWeek.setDate(diff);
      startOfWeek.setHours(0, 0, 0, 0);
      return { startAt: startOfWeek.getTime(), endAt };
    }

    case "7d": {
      const weekAgo = new Date(now);
      weekAgo.setDate(weekAgo.getDate() - 7);
      return { startAt: startOfDay(weekAgo).getTime(), endAt };
    }

    case "thisMonth": {
      const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      return { startAt: firstOfMonth.getTime(), endAt };
    }

    case "30d": {
      const monthAgo = new Date(now);
      monthAgo.setDate(monthAgo.getDate() - 30);
      return { startAt: startOfDay(monthAgo).getTime(), endAt };
    }

    case "90d": {
      const threeMonthsAgo = new Date(now);
      threeMonthsAgo.setDate(threeMonthsAgo.getDate() - 90);
      return { startAt: startOfDay(threeMonthsAgo).getTime(), endAt };
    }

    case "thisYear": {
      const firstOfYear = new Date(now.getFullYear(), 0, 1);
      return { startAt: firstOfYear.getTime(), endAt };
    }

    case "6months": {
      const sixMonthsAgo = new Date(now);
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
      return { startAt: startOfDay(sixMonthsAgo).getTime(), endAt };
    }

    default:
      return { startAt: startOfDay(now).getTime(), endAt };
  }
}

export function getPreviousPeriodParams(
  range: DateRange
): DateRangeParams | null {
  const current = getDateRangeParams(range);
  const duration = current.endAt - current.startAt;

  return {
    startAt: current.startAt - duration,
    endAt: current.startAt - 1,
  };
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  if (minutes < 60) return `${minutes}m ${remainingSeconds}s`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours}h ${remainingMinutes}m`;
}
