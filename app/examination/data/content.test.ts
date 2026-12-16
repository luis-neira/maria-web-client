import { httpClient } from "../../http/client";
import {
	type CatalogEntry,
	loadExamination,
	loadExaminationCatalog,
} from "./content";

vi.mock("../../http/client", () => ({ httpClient: { getJson: vi.fn() } }));

describe("examination content", () => {
	it("uses the catalog order and the starting path supplied for each resource", async () => {
		const requests = vi.mocked(httpClient.getJson);
		requests.mockImplementation(async (path) => {
			switch (path) {
				case "/api/states-of-life/lay%2Fvisitor/examination-catalog":
					return {
						data: [
							{
								resourceType: "social-teaching-themes",
								title: "Social teaching",
								path: "/api/themes",
							},
							{
								resourceType: "church-precepts",
								title: "Precepts",
								path: "/api/church-precepts",
							},
						],
					};
				case "/api/themes":
					return { data: [{ id: 5, title: "Dignity" }] };
				case "/api/themes/5/questions":
					return {
						data: [
							{ id: 2, text: "Social question two" },
							{ id: 1, text: "Social question one" },
						],
					};
				case "/api/church-precepts":
					return { data: [{ id: 5, text: "First precept" }] };
				case "/api/church-precepts/5/questions":
					return { data: [{ id: 2, text: "Precept question" }] };
				default:
					throw new Error(`Unexpected request ${path}`);
			}
		});

		const signal = new AbortController().signal;
		const entries = await loadExaminationCatalog("lay/visitor", signal);
		expect(entries.map(({ title }) => title)).toEqual([
			"Social teaching",
			"Precepts",
		]);
		const social = await loadExamination(entries[0], signal);
		const precepts = await loadExamination(entries[1], signal);

		expect(social).toEqual({
			kind: "sectioned",
			sections: [
				{
					key: "/api/themes/5",
					title: "Dignity",
					questions: [
						{ key: "/api/themes/5/questions/2", text: "Social question two" },
						{ key: "/api/themes/5/questions/1", text: "Social question one" },
					],
				},
			],
		});
		expect(precepts).toEqual({
			kind: "sectioned",
			sections: [
				{
					key: "/api/church-precepts/5",
					title: "First precept",
					questions: [
						{
							key: "/api/church-precepts/5/questions/2",
							text: "Precept question",
						},
					],
				},
			],
		});
	});

	it("rejects invalid question records rather than presenting a partial examination", async () => {
		const entry: CatalogEntry = {
			key: "commandments:/api/commandments",
			path: "/api/commandments",
			resourceType: "commandments",
			title: "Ten Commandments",
		};
		vi.mocked(httpClient.getJson)
			.mockResolvedValueOnce({
				data: [{ number: 1, text: "First commandment" }],
			})
			.mockResolvedValueOnce({ data: [{ id: 2, text: null }] });

		await expect(
			loadExamination(entry, new AbortController().signal),
		).rejects.toThrow("Invalid text");
	});
});
