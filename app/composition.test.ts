import { createApplication } from "./composition";
import type { HttpClient } from "./http/http-client";

describe("application composition", () => {
	it("keeps examination sessions independent between applications", () => {
		const http: HttpClient = {
			getJson: async () => {
				throw new Error("Unexpected request");
			},
		};
		const first = createApplication(http);
		const second = createApplication(http);

		first.examinationSession.confirmSelection("married");

		expect(
			first.examinationSession.getSnapshot()?.confirmedStateOfLifeKey,
		).toBe("married");
		expect(second.examinationSession.getSnapshot()).toBeUndefined();
	});
});
