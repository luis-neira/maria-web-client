import { loadExamination, loadExaminationCatalog } from "../../composition";

const requests = vi.hoisted(() =>
	vi.fn<(path: string, signal: AbortSignal) => Promise<unknown>>(),
);

vi.mock("../../http/client", () => ({
	createApiClient: () => ({
		getJson: (path: string, signal: AbortSignal) => requests(path, signal),
	}),
}));

describe("examination content", () => {
	it("loads a state of life examination and its duties using the same signal", async () => {
		const signal = new AbortController().signal;
		requests.mockImplementation(async (path) => {
			if (path === "/api/states-of-life/lay/examination-catalog")
				return {
					data: [
						{
							resourceType: "state-of-life-examination",
							path: "/api/examination",
							title: "Examination",
						},
					],
				};
			if (path === "/api/examination") return { data: { id: 1 } };
			if (path === "/api/examination/duties") return { data: [] };
			throw new Error(`Unexpected request ${path}`);
		});

		await loadExaminationCatalog("lay", signal);
		await expect(
			loadExamination("lay", "state-of-life-examination", signal),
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
		const social = await loadExamination(
			"lay/visitor",
			entries[0].resourceType,
			signal,
		);
		const precepts = await loadExamination(
			"lay/visitor",
			entries[1].resourceType,
			signal,
		);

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

	it("rejects an examination absent from the loaded catalog", async () => {
		requests.mockResolvedValueOnce({ data: [] });
		const signal = new AbortController().signal;
		await loadExaminationCatalog("missing", signal);

		await expect(
			loadExamination("missing", "commandments", signal),
		).rejects.toThrow("Examination is absent from the loaded catalog");
	});

	it("does not return a superseded catalog whose paths were not saved", async () => {
		let finishFirst!: (value: unknown) => void;
		requests.mockReturnValueOnce(
			new Promise((resolve) => {
				finishFirst = resolve;
			}),
		);
		requests.mockRejectedValueOnce(new Error("Refresh failed"));
		const signal = new AbortController().signal;
		const first = loadExaminationCatalog("overlap", signal);
		const second = loadExaminationCatalog("overlap", signal);

		await expect(second).rejects.toThrow("Refresh failed");
		finishFirst({
			data: [
				{ resourceType: "commandments", title: "Commandments", path: "/old" },
			],
		});
		await expect(first).rejects.toThrow("Catalog request was superseded");
	});

	it("replaces paths when a catalog is refreshed", async () => {
		requests.mockResolvedValueOnce({
			data: [
				{ resourceType: "commandments", title: "Commandments", path: "/old" },
			],
		});
		requests.mockResolvedValueOnce({
			data: [
				{ resourceType: "commandments", title: "Commandments", path: "/new" },
			],
		});
		requests.mockResolvedValueOnce({ data: [] });
		const signal = new AbortController().signal;

		await loadExaminationCatalog("refreshed", signal);
		await loadExaminationCatalog("refreshed", signal);
		await expect(
			loadExamination("refreshed", "commandments", signal),
		).resolves.toEqual({ kind: "sectionless", questions: [] });
		expect(requests).toHaveBeenCalledWith("/new", signal);
	});

	it("passes through question data returned by the API", async () => {
		requests
			.mockResolvedValueOnce({
				data: [
					{
						resourceType: "commandments",
						path: "/api/commandments",
						title: "Ten Commandments",
					},
				],
			})
			.mockResolvedValueOnce({
				data: [{ number: 1, text: "First commandment" }],
			})
			.mockResolvedValueOnce({ data: [{ id: 2, text: null }] });

		const signal = new AbortController().signal;
		await loadExaminationCatalog("lay", signal);
		await expect(
			loadExamination("lay", "commandments", signal),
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
