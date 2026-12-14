import { mariaApiBaseUrl } from "../maria-api";

export const commandmentsUrl = `${mariaApiBaseUrl}/api/commandments`;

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
