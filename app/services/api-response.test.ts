import { expectTypeOf } from "vitest";
import { stateOfLifeCategoriesService } from "../composition";
import type { CatalogOption } from "./state-of-life-categories";

describe("state of life categories service types", () => {
	it("returns an array of catalog options", () => {
		expectTypeOf(stateOfLifeCategoriesService.list).returns.toEqualTypeOf<
			Promise<CatalogOption[]>
		>();
	});
});
