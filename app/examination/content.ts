import { httpClient } from "../http/client";

export type Question = { id: number; text: string };
export type Section = {
	title: string;
	citation?: string;
	questions: Question[];
};
export type Collection = {
	title: string;
	description: string;
	sections: Section[];
	questions?: Question[];
};

async function list(
	path: string,
	signal: AbortSignal,
): Promise<Record<string, unknown>[]> {
	const payload = await httpClient.getJson(`/api/${path}`, signal);
	const data = (payload as { data?: unknown } | null)?.data;
	if (
		!Array.isArray(data) ||
		data.length === 0 ||
		data.some((item) => !item || typeof item !== "object")
	) {
		throw new Error(`Invalid or empty content: ${path}`);
	}
	return data as Record<string, unknown>[];
}

function stringField(record: Record<string, unknown>, field: string): string {
	const value = record[field];
	if (typeof value !== "string" || !value.trim())
		throw new Error(`Invalid ${field} in examination content`);
	return value;
}

function idField(record: Record<string, unknown>, field: string): number {
	const value = record[field];
	if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1)
		throw new Error(`Invalid ${field} in examination content`);
	return value;
}

async function questions(
	path: string,
	signal: AbortSignal,
): Promise<Question[]> {
	return (await list(path, signal)).map((item) => ({
		id: idField(item, "id"),
		text: stringField(item, "text"),
	}));
}

async function grouped(
	path: string,
	id: string,
	title: string,
	signal: AbortSignal,
): Promise<Section[]> {
	const records = await list(path, signal);
	return Promise.all(
		records.map(async (record) => ({
			title: stringField(record, title),
			...(path === "order-of-penance/gospel-sayings"
				? { citation: stringField(record, "citation") }
				: {}),
			questions: await questions(
				`${path}/${idField(record, id)}/questions`,
				signal,
			),
		})),
	);
}

export async function loadCommonExamination(
	signal: AbortSignal,
): Promise<Collection[]> {
	const [commandments, precepts, preparation, gospel, social] =
		await Promise.all([
			grouped("commandments", "number", "text", signal),
			grouped("church-precepts", "id", "text", signal),
			questions("order-of-penance/prep-questions", signal),
			grouped("order-of-penance/gospel-sayings", "id", "text", signal),
			grouped("social-teaching-themes", "id", "title", signal),
		]);
	return [
		{
			title: "Ten Commandments",
			description: "Reflect on the commandments.",
			sections: commandments,
		},
		{
			title: "Church precepts",
			description: "Reflect on the precepts of the Church.",
			sections: precepts,
		},
		{
			title: "Order of Penance",
			description: "Reflect on the questions and sayings of the Gospel.",
			questions: preparation,
			sections: gospel,
		},
		{
			title: "Catholic social teaching",
			description: "Reflect on our responsibilities to others.",
			sections: social,
		},
	];
}
