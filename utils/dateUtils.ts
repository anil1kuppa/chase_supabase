export const openMinutes = 9 * 60 + 16; // 09:16
export const closeMinutes = 15 * 60 + 29; // 15:29
export const rolloverMinutes = 15 * 60 + 0; // 15:00

export const toISTWithTime = (date: Date): { dateString: string; hours: number; minutes: number } => {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;
  const hour = parts.find((p) => p.type === "hour")?.value;
  const minute = parts.find((p) => p.type === "minute")?.value;
  const second = parts.find((p) => p.type === "second")?.value;

  return {
    dateString: `${year}-${month}-${day} ${hour}:${minute}:${second}`,
    hours: parseInt(hour || "0"),
    minutes: parseInt(minute || "0"),
  };
}
