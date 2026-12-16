import { httpClient } from "../../http/client";
import { fetchList } from "./api";

type ApiRecord = Record<string, unknown>;

export type Question = { key: string; text: string };
export type Section = {
	key: string;
	title: string;
	citation?: string;
	questions: Question[];
};
export type ExaminationContent =
	| { kind: "sectioned"; sections: Section[] }
	| { kind: "sectionless"; questions: Question[] };

const resourceLoaders = {
	commandments: (path: string, signal: AbortSignal) =>
		loadSections(path, "number", "text", signal),
	"church-precepts": (path: string, signal: AbortSignal) =>
		loadSections(path, "id", "text", signal),
	"order-of-penance": loadOrderOfPenance,
	"social-teaching-themes": (path: string, signal: AbortSignal) =>
		loadSections(path, "id", "title", signal),
	"state-of-life-examination": loadStateOfLifeExamination,
};

export type CatalogEntry = {
	key: string;
	title: string;
	resourceType: keyof typeof resourceLoaders;
	path: string;
};

function record(value: unknown): ApiRecord {
	if (!value || typeof value !== "object" || Array.isArray(value)) {
		throw new Error("Invalid examination record");
	}
	return value as ApiRecord;
}

function stringField(item: ApiRecord, field: string) {
	const value = item[field];
	if (typeof value !== "string" || !value.trim()) {
		throw new Error(`Invalid ${field} in examination content`);
	}
	return value;
}

function idField(item: ApiRecord, field: string) {
	const value = item[field];
	if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1) {
		throw new Error(`Invalid ${field} in examination content`);
	}
	return value;
}

function apiPath(item: ApiRecord, field: string) {
	const path = stringField(item, field);
	const url = new URL(path, "https://maria.invalid");
	if (
		!path.startsWith("/api/") ||
		url.pathname !== path ||
		url.search ||
		url.hash
	) {
		throw new Error("Invalid examination resource path");
	}
	return path;
}

function isResourceType(value: string): value is CatalogEntry["resourceType"] {
	return Object.hasOwn(resourceLoaders, value);
}

export async function loadExaminationCatalog(
	stateOfLifeKey: string,
	signal: AbortSignal,
) {
	const items = await fetchList<unknown>(
		`/api/states-of-life/${encodeURIComponent(stateOfLifeKey)}/examination-catalog`,
		signal,
	);
	return items.map((value): CatalogEntry => {
		const item = record(value);
		const resourceType = stringField(item, "resourceType");
		if (!isResourceType(resourceType)) {
			throw new Error(`Unsupported examination resource: ${resourceType}`);
		}
		const path = apiPath(item, "path");
		return {
			resourceType,
			path,
			title: stringField(item, "title"),
			key: `${resourceType}:${path}`,
		};
	});
}

async function loadQuestions(
	path: string,
	signal: AbortSignal,
): Promise<Question[]> {
	return (await fetchList<unknown>(path, signal)).map((value) => {
		const item = record(value);
		return {
			key: `${path}/${idField(item, "id")}`,
			text: stringField(item, "text"),
		};
	});
}

async function loadSections(
	path: string,
	id: string,
	title: string,
	signal: AbortSignal,
	citation?: "citation",
): Promise<Section[]> {
	const items = await fetchList<unknown>(path, signal);
	return Promise.all(
		items.map(async (value) => {
			const item = record(value);
			const key = `${path}/${idField(item, id)}`;
			return {
				key,
				title: stringField(item, title),
				citation: citation && stringField(item, citation),
				questions: await loadQuestions(`${key}/questions`, signal),
			};
		}),
	);
}

async function loadOrderOfPenance(
	path: string,
	signal: AbortSignal,
): Promise<Section[]> {
	const form = record(await httpClient.getJson(path, signal));
	if (form.data !== null || !Array.isArray(form.links)) {
		throw new Error("Invalid Order of Penance form");
	}
	const links = form.links.map(record);
	const prepPath = apiPath(
		record(links.find((link) => link.rel === "prep-questions")),
		"href",
	);
	const gospelPath = apiPath(
		record(links.find((link) => link.rel === "gospel-sayings")),
		"href",
	);
	const [questions, gospel] = await Promise.all([
		loadQuestions(prepPath, signal),
		loadSections(gospelPath, "id", "text", signal, "citation"),
	]);
	return questions.length > 0 || gospel.length > 0
		? [{ key: prepPath, title: "Introductory questions", questions }, ...gospel]
		: [];
}

async function loadStateOfLifeExamination(path: string, signal: AbortSignal) {
	const examination = record(await httpClient.getJson(path, signal));
	idField(record(examination.data), "id");
	return loadSections(`${path}/duties`, "id", "title", signal);
}

export async function loadExamination(
	entry: CatalogEntry,
	signal: AbortSignal,
): Promise<ExaminationContent> {
	const sections = await resourceLoaders[entry.resourceType](
		entry.path,
		signal,
	);
	return sections.length > 0
		? { kind: "sectioned", sections }
		: { kind: "sectionless", questions: [] };
}
