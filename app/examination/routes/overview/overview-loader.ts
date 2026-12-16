import type { CatalogEntry } from "@services/examination-catalog";
import { href, redirect } from "react-router";
import type {
	ExaminationContent,
	ExaminationContentService,
} from "../../examination-content";
import type { ExaminationSession } from "../../session/session";
import type { Route } from "./+types/overview";

type OverviewLoaderDependencies = {
	examinationSession: Pick<ExaminationSession, "getSnapshot">;
	examinationCatalogService: {
		loadCatalog: (
			stateOfLifeKey: string,
			signal: AbortSignal,
		) => Promise<CatalogEntry[]>;
	};
	examinationContentServices: Record<
		CatalogEntry["resourceType"],
		ExaminationContentService
	>;
};

type Snapshot<T> = { status: "ready"; data: T } | { status: "error" };

export function createOverviewLoader({
	examinationCatalogService,
	examinationContentServices,
	examinationSession,
}: OverviewLoaderDependencies) {
	return async function clientLoader({
		request,
		params,
	}: Pick<Route.ClientLoaderArgs, "request" | "params">) {
		const selection = examinationSession.getSnapshot()?.confirmedStateOfLifeKey;
		if (!selection) throw redirect(href("/examination"));

		let catalog: Snapshot<CatalogEntry[]>;
		try {
			catalog = {
				status: "ready",
				data: await examinationCatalogService.loadCatalog(
					selection,
					request.signal,
				),
			};
		} catch (error) {
			if (request.signal.aborted) throw error;
			console.warn("Could not load the examination catalog.", error);
			return {
				catalog: { status: "error" } as Snapshot<CatalogEntry[]>,
				entry: undefined,
				content: undefined,
			};
		}

		const entry = catalog.data.find(
			(item) => item.resourceType === params.examination,
		);

		let content: Snapshot<ExaminationContent> | undefined;
		if (entry) {
			try {
				content = {
					status: "ready",
					data: await examinationContentServices[entry.resourceType](
						entry.path,
						request.signal,
					),
				};
			} catch (error) {
				if (request.signal.aborted) throw error;
				console.warn("Could not load examination content.", error);
				content = { status: "error" };
			}
		}

		return { catalog, entry, content };
	};
}
