import { createSessionLoader } from "./session";

describe("examination session loader", () => {
	it("returns the catalog supplied by its service", async () => {
		const catalog = {
			categories: [{ key: "lay", title: "Lay" }],
			statesOfLife: [],
		};
		const load = createSessionLoader({
			stateOfLifeCatalogService: { loadCatalog: async () => catalog },
		});

		await expect(
			load({ request: new Request("http://localhost/examination") }),
		).resolves.toEqual({ catalog });
	});
});
