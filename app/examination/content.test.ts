import { httpClient } from "../http/client";
import { loadCommonExamination } from "./content";

vi.mock("../http/client", () => ({ httpClient: { getJson: vi.fn() } }));

describe("common examination content", () => {
	it("preserves the four collections and their grouped questions", async () => {
		vi.mocked(httpClient.getJson).mockImplementation(async (path) => {
			const records: Record<string, unknown[]> = {
				"/api/commandments": [{ number: 1, text: "First commandment" }],
				"/api/commandments/1/questions": [{ id: 1, text: "First question" }],
				"/api/church-precepts": [{ id: 2, text: "First precept" }],
				"/api/church-precepts/2/questions": [
					{ id: 3, text: "Precept question" },
				],
				"/api/order-of-penance/prep-questions": [
					{ id: 4, text: "Preparation question" },
				],
				"/api/order-of-penance/gospel-sayings": [
					{ id: 5, text: "Gospel saying", citation: "Jn 1:1" },
				],
				"/api/order-of-penance/gospel-sayings/5/questions": [
					{ id: 6, text: "Gospel question" },
				],
				"/api/social-teaching-themes": [{ id: 7, title: "Dignity" }],
				"/api/social-teaching-themes/7/questions": [
					{ id: 8, text: "Social question" },
				],
			};
			if (!(path in records)) throw new Error(`Unexpected request ${path}`);
			return { data: records[path] };
		});
		const collections = await loadCommonExamination(
			new AbortController().signal,
		);
		expect(collections[2].sections[0].citation).toBe("Jn 1:1");
		expect(collections.map((collection) => collection.title)).toEqual([
			"Ten Commandments",
			"Church precepts",
			"Order of Penance",
			"Catholic social teaching",
		]);
		expect(collections[2].questions?.[0].text).toBe("Preparation question");
		expect(collections[2].sections[0].questions[0].text).toBe(
			"Gospel question",
		);
	});
});
