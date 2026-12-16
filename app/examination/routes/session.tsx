import { useCallback, useEffect, useState } from "react";
import {
	href,
	Outlet,
	type ShouldRevalidateFunctionArgs,
	useLocation,
	useMatches,
	useNavigate,
	useOutletContext,
} from "react-router";
import { loadStateOfLifeCatalog } from "../api";
import {
	type CatalogEntry,
	type ExaminationContent,
	loadExamination,
	loadExaminationCatalog,
} from "../content";
import { examinationWorkspaceRouteId } from "../route-ids";
import type { Route } from "./+types/session";

export async function clientLoader({
	request,
}: Pick<Route.ClientLoaderArgs, "request">) {
	try {
		return { catalog: await loadStateOfLifeCatalog(request.signal) };
	} catch (error) {
		if (request.signal.aborted) throw error;
		console.warn("Could not load the public state-of-life catalog.", error);
		return { catalog: null };
	}
}

export function shouldRevalidate({
	currentUrl,
	nextUrl,
	defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
	// Workspace navigation needs only the snapshots held by the active session.
	if (
		currentUrl.pathname !== nextUrl.pathname ||
		currentUrl.search !== nextUrl.search
	) {
		return nextUrl.pathname === href("/examination") && defaultShouldRevalidate;
	}
	return defaultShouldRevalidate;
}

type Snapshot<T> = { status: "ready"; data: T } | { status: "error" };

type Session = {
	selection: { key: string };
	replacementFrom?: string;
	catalog?: Snapshot<CatalogEntry[]>;
	examinations: Record<string, Snapshot<ExaminationContent> | undefined>;
	visitedSections: ReadonlySet<string>;
	marks: ReadonlySet<string>;
};

type ExaminationSession = {
	confirmedStateOfLifeKey: string | undefined;
	catalog: Session["catalog"];
	entry: CatalogEntry | undefined;
	content: Snapshot<ExaminationContent> | undefined;
	examinations: Session["examinations"];
	visitedSections: Session["visitedSections"];
	marks: Session["marks"];
	onToggleMark: (key: string) => void;
	onSectionOpened: (key: string) => void;
	onCatalogRetry: () => void;
	onContentRetry: () => void;
	onChangeStateOfLife: () => void;
	onSelectionCleared: () => void;
	onSelectionConfirmed: (key: string) => void;
};

export function useExaminationSession() {
	return useOutletContext<ExaminationSession>();
}

export default function Examination() {
	// Successful snapshots live for the session, including across route changes and connectivity loss.
	const [session, setSession] = useState<Session>();
	const location = useLocation();
	const navigate = useNavigate();
	const replacementFrom = session?.replacementFrom;
	const replacementCommitted =
		location.pathname === href("/examination") &&
		replacementFrom !== undefined &&
		location.state?.replacementFrom === replacementFrom;
	const workspace = useMatches().find(
		({ id }) => id === examinationWorkspaceRouteId,
	);
	const isWorkspace = workspace !== undefined;
	const selection = replacementCommitted ? undefined : session?.selection;
	const catalog = session?.catalog;
	const entry =
		catalog?.status === "ready"
			? catalog.data.find(
					({ resourceType }) => resourceType === workspace?.params.examination,
				)
			: undefined;
	const content = entry && session?.examinations[entry.key];

	// Only the committed destination can discard the session. A superseded navigation leaves it active.
	useEffect(() => {
		if (replacementCommitted) {
			setSession((current) =>
				current?.replacementFrom === replacementFrom ? undefined : current,
			);
		}
	}, [replacementCommitted, replacementFrom]);

	useEffect(() => {
		if (!isWorkspace || !selection || catalog) return;
		const controller = new AbortController();

		function save(snapshot: Snapshot<CatalogEntry[]>) {
			if (controller.signal.aborted) return;
			setSession((current) =>
				current && current.selection === selection
					? { ...current, catalog: snapshot }
					: current,
			);
		}

		loadExaminationCatalog(selection.key, controller.signal).then(
			(data) => save({ status: "ready", data }),
			(error: unknown) => {
				if (controller.signal.aborted) return;
				console.warn("Could not load the examination catalog.", error);
				save({ status: "error" });
			},
		);
		return () => controller.abort();
	}, [isWorkspace, selection, catalog]);

	useEffect(() => {
		if (!entry || !selection || content) return;
		const controller = new AbortController();

		function save(snapshot: Snapshot<ExaminationContent>) {
			if (controller.signal.aborted || !entry) return;
			setSession((current) =>
				current && current.selection === selection
					? {
							...current,
							examinations: { ...current.examinations, [entry.key]: snapshot },
						}
					: current,
			);
		}

		loadExamination(entry, controller.signal).then(
			(data) => save({ status: "ready", data }),
			(error: unknown) => {
				if (controller.signal.aborted) return;
				console.warn("Could not load examination content.", error);
				save({ status: "error" });
			},
		);
		return () => controller.abort();
	}, [entry, content, selection]);

	function handleCatalogRetry() {
		setSession((current) => current && { ...current, catalog: undefined });
	}

	function handleToggleMark(key: string) {
		setSession((current) => {
			if (!current) return current;
			const marks = new Set(current.marks);
			if (marks.has(key)) marks.delete(key);
			else marks.add(key);
			return { ...current, marks };
		});
	}

	function handleContentRetry() {
		if (!entry) return;
		setSession(
			(current) =>
				current && {
					...current,
					examinations: { ...current.examinations, [entry.key]: undefined },
				},
		);
	}

	const handleSectionOpened = useCallback(function handleSectionOpened(
		key: string,
	) {
		setSession((current) =>
			current && !current.visitedSections.has(key)
				? {
						...current,
						visitedSections: new Set([...current.visitedSections, key]),
					}
				: current,
		);
	}, []);

	function handleChangeStateOfLife() {
		setSession(
			(current) => current && { ...current, replacementFrom: location.key },
		);
		void navigate(href("/examination"), {
			state: { replacementFrom: location.key },
		});
	}

	function handleSelectionCleared() {
		setSession(undefined);
	}

	function handleSelectionConfirmed(key: string) {
		setSession((current) =>
			current?.selection.key === key
				? current
				: {
						selection: { key },
						examinations: {},
						visitedSections: new Set(),
						marks: new Set(),
					},
		);
	}

	return (
		<Outlet
			context={
				{
					confirmedStateOfLifeKey: selection?.key,
					catalog,
					entry,
					content,
					examinations: session?.examinations ?? {},
					visitedSections: session?.visitedSections ?? new Set(),
					marks: session?.marks ?? new Set(),
					onToggleMark: handleToggleMark,
					onSectionOpened: handleSectionOpened,
					onCatalogRetry: handleCatalogRetry,
					onContentRetry: handleContentRetry,
					onChangeStateOfLife: handleChangeStateOfLife,
					onSelectionCleared: handleSelectionCleared,
					onSelectionConfirmed: handleSelectionConfirmed,
				} satisfies ExaminationSession
			}
		/>
	);
}
