import { useEffect, useReducer, useState } from "react";
import { Outlet, useOutletContext } from "react-router";
import { loadStateOfLifeCatalog } from "../api";
import { type Collection, loadCommonExamination } from "../content";
import type { Route } from "./+types/session";

export async function clientLoader({
	request,
}: Pick<Route.ClientLoaderArgs, "request">) {
	try {
		return { catalog: await loadStateOfLifeCatalog(request.signal) };
	} catch (error) {
		if (request.signal.aborted) {
			throw error;
		}
		console.warn("Could not load the public state-of-life catalog.", error);
		return { catalog: null };
	}
}

type ExaminationSession = {
	confirmedStateOfLifeKey: string | undefined;
	content: Collection[] | null;
	contentStatus: "loading" | "ready" | "error";
	onContentRetry: () => void;
	navigation: Navigation;
	onCollectionSelected: (index: number) => void;
	onSectionOpened: (index: number) => void;
	onSectionsOpened: () => void;
	onCollectionsOpened: () => void;
	onSelectionCleared: () => void;
	onSelectionConfirmed: (key: string) => void;
};

type Navigation = {
	collectionIndex?: number;
	sectionIndex?: number;
	visited: string[];
};
type NavigationAction =
	| { type: "collection"; index: number }
	| { type: "section"; index: number }
	| { type: "sections" }
	| { type: "collections" }
	| { type: "reset" };
const initialNavigation: Navigation = { visited: [] };
function navigationReducer(
	state: Navigation,
	action: NavigationAction,
): Navigation {
	switch (action.type) {
		case "collection":
			return {
				...state,
				collectionIndex: action.index,
				sectionIndex: undefined,
			};
		case "section": {
			const key = `${state.collectionIndex}:${action.index}`;
			return {
				...state,
				sectionIndex: action.index,
				visited: state.visited.includes(key)
					? state.visited
					: [...state.visited, key],
			};
		}
		case "sections":
			return { ...state, sectionIndex: undefined };
		case "collections":
			return { ...state, collectionIndex: undefined, sectionIndex: undefined };
		case "reset":
			return initialNavigation;
	}
}

export function useExaminationSession() {
	return useOutletContext<ExaminationSession>();
}

export default function Examination() {
	// Leaving the examination routes unmounts this state, including on a fresh visit.
	const [confirmedStateOfLifeKey, setConfirmedStateOfLifeKey] =
		useState<string>();
	const [navigation, dispatch] = useReducer(
		navigationReducer,
		initialNavigation,
	);
	// A successful public-content snapshot stays fixed for this session, so
	// navigation remains available offline. A new session retrieves it again.
	const [content, setContent] = useState<Collection[] | null>(null);
	const [contentStatus, setContentStatus] = useState<
		"loading" | "ready" | "error"
	>("loading");
	useEffect(() => {
		if (!confirmedStateOfLifeKey || content || contentStatus !== "loading")
			return;
		const controller = new AbortController();
		loadCommonExamination(controller.signal)
			.then((result) => {
				if (!controller.signal.aborted) {
					setContent(result);
					setContentStatus("ready");
				}
			})
			.catch((error: unknown) => {
				if (!controller.signal.aborted) {
					console.warn("Could not load examination content.", error);
					setContentStatus("error");
				}
			});
		return () => controller.abort();
	}, [confirmedStateOfLifeKey, content, contentStatus]);

	function handleContentRetry() {
		setContentStatus("loading");
	}

	function handleSelectionCleared() {
		setConfirmedStateOfLifeKey(undefined);
		dispatch({ type: "reset" });
	}
	function handleCollectionSelected(index: number) {
		dispatch({ type: "collection", index });
	}
	function handleSectionOpened(index: number) {
		dispatch({ type: "section", index });
	}
	function handleSectionsOpened() {
		dispatch({ type: "sections" });
	}
	function handleCollectionsOpened() {
		dispatch({ type: "collections" });
	}

	function handleSelectionConfirmed(key: string) {
		setConfirmedStateOfLifeKey(key);
	}

	return (
		<Outlet
			context={
				{
					confirmedStateOfLifeKey,
					content,
					contentStatus,
					navigation,
					onCollectionSelected: handleCollectionSelected,
					onSectionOpened: handleSectionOpened,
					onSectionsOpened: handleSectionsOpened,
					onCollectionsOpened: handleCollectionsOpened,
					onContentRetry: handleContentRetry,
					onSelectionCleared: handleSelectionCleared,
					onSelectionConfirmed: handleSelectionConfirmed,
				} satisfies ExaminationSession
			}
		/>
	);
}
