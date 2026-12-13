const BLOG_TIMEZONE = "Asia/Shanghai";

const YYYYMMDD_FORMATTER = new Intl.DateTimeFormat("en-CA", {
	timeZone: BLOG_TIMEZONE,
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

export function formatDateToYYYYMMDD(date: Date): string {
	const parsed = new Date(date);
	if (Number.isNaN(parsed.getTime())) {
		return "";
	}
	const parts = YYYYMMDD_FORMATTER.formatToParts(parsed);
	const year = parts.find((p) => p.type === "year")?.value;
	const month = parts.find((p) => p.type === "month")?.value;
	const day = parts.find((p) => p.type === "day")?.value;
	if (!year || !month || !day) {
		return parsed.toISOString().substring(0, 10);
	}
	return `${year}-${month}-${day}`;
}
