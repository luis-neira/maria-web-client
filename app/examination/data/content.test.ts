import {
	type CatalogEntry,
	loadExamination,
	loadExaminationCatalog,
} from "./content";

const requests = vi.hoisted(() =>
	vi.fn<(path: string, signal: AbortSignal) => Promise<unknown>>(),
);

vi.mock("../../http/client", () => ({
	createApiClient: (path: string) => ({
		getJson: (signal: AbortSignal) => requests(path, signal),
	}),
}));

describe("examination content", () => {
	it("loads a state of life examination and its duties using the same signal", async () => {
		const signal = new AbortController().signal;
		requests.mockImplementation(async (path) => {
			if (path === "/api/examination") return { data: { id: 1 } };
			if (path === "/api/examination/duties") return { data: [] };
			throw new Error(`Unexpected request ${path}`);
		});

		await expect(
			loadExamination(
				{
					key: "state-of-life-examination:/api/examination",
					path: "/api/examination",
					resourceType: "state-of-life-examination",
					title: "Examination",
				},
				signal,
			),
		).resolves.toEqual({ kind: "sectionless", questions: [] });
		expect(requests).toHaveBeenCalledWith("/api/examination", signal);
		expect(requests).toHaveBeenCalledWith("/api/examination/duties", signal);
	});

	it("uses the catalog order and the starting path supplied for each resource", async () => {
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

	it("passes through question data returned by the API", async () => {
		const entry: CatalogEntry = {
			key: "commandments:/api/commandments",
			path: "/api/commandments",
			resourceType: "commandments",
			title: "Ten Commandments",
		};
		requests
			.mockResolvedValueOnce({
				data: [{ number: 1, text: "First commandment" }],
			})
			.mockResolvedValueOnce({ data: [{ id: 2, text: null }] });

		await expect(
			loadExamination(entry, new AbortController().signal),
		).resolves.toEqual({
			kind: "sectioned",
			sections: [
				{
					key: "/api/commandments/1",
					title: "First commandment",
					questions: [{ key: "/api/commandments/1/questions/2", text: null }],
				},
			],
		});
	});
});
