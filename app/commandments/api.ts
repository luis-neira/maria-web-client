const baseUrl =
	import.meta.env.VITE_MARIA_API_BASE_URL || "http://localhost:3000";
export const commandmentsUrl = `${baseUrl.replace(/\/+$/, "")}/api/commandments`;

type Commandment = {
	number: number;
	text: string;
};

export function isCommandment(value: unknown): value is Commandment {
	return (
		typeof value === "object" &&
		value !== null &&
		"number" in value &&
		typeof value.number === "number" &&
		Number.isInteger(value.number) &&
		"text" in value &&
		typeof value.text === "string"
	);
}

export function isEnvelope(value: unknown): value is { data: unknown } {
	return (
		typeof value === "object" &&
		value !== null &&
		!Array.isArray(value) &&
		"data" in value &&
		(!("meta" in value) ||
			(typeof value.meta === "object" &&
				value.meta !== null &&
				!Array.isArray(value.meta)))
	);
}
