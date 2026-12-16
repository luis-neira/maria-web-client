import { Button, Group, Modal, Text } from "@mantine/core";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
	href,
	Outlet,
	type ShouldRevalidateFunctionArgs,
	useBlocker,
	useLocation,
	useNavigate,
	useOutletContext,
} from "react-router";
import type { ClientDependencies } from "../../client-dependencies";
import { clientDependencies } from "../../client-dependencies";
import { useExaminationSessionStore } from "../../examination-session-context";
import type { MarkedReflection, Session } from "../session/session";
import type { Route } from "./+types/session";

export function createSessionLoader({
	stateOfLifeCatalogService,
}: ClientDependencies) {
	return async function clientLoader({
		request,
	}: Pick<Route.ClientLoaderArgs, "request">) {
		try {
			return {
				catalog: await stateOfLifeCatalogService.loadCatalog(request.signal),
			};
		} catch (error) {
			if (request.signal.aborted) throw error;
			console.warn("Could not load the public state-of-life catalog.", error);
			return { catalog: null };
		}
	};
}

export const clientLoader = createSessionLoader(clientDependencies);

export function shouldRevalidate({
	currentUrl,
	nextUrl,
	defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
	if (
		currentUrl.pathname !== nextUrl.pathname ||
		currentUrl.search !== nextUrl.search
	)
		return nextUrl.pathname === href("/examination") && defaultShouldRevalidate;
	return defaultShouldRevalidate;
}

type Context = {
	session: Session | undefined;
	confirmedStateOfLifeKey: string | undefined;
	onToggleMark: (reflection: MarkedReflection) => void;
	onSectionOpened: (key: string) => void;
	onExaminationOpened: (key: string) => void;
	onChangeStateOfLife: () => void;
	onSelectionCleared: (change: () => void) => void;
	onSelectionConfirmed: (key: string) => void;
};
export function useExaminationSession() {
	return useOutletContext<Context>();
}

export default function Examination() {
	const examinationSession = useExaminationSessionStore();
	const session = useSyncExternalStore(
		examinationSession.subscribe,
		examinationSession.getSnapshot,
		examinationSession.getSnapshot,
	);
	const location = useLocation();
	const navigate = useNavigate();
	const [pendingAction, setPendingAction] = useState<
		{ type: "replacement" } | { type: "selection"; change: () => void }
	>();
	const [replacementFrom, setReplacementFrom] = useState<string>();
	const blocker = useBlocker(
		({ nextLocation }) =>
			Boolean(session?.marks.length) && nextLocation.pathname === href("/"),
	);
	const replacementCommitted =
		location.pathname === href("/examination") &&
		replacementFrom !== undefined &&
		location.state?.replacementFrom === replacementFrom;
	useEffect(() => {
		if (replacementCommitted) {
			examinationSession.clear();
			setReplacementFrom(undefined);
		}
	}, [replacementCommitted, examinationSession]);
	function startReplacement() {
		setPendingAction(undefined);
		setReplacementFrom(location.key);
		void navigate(href("/examination"), {
			state: { replacementFrom: location.key },
		});
	}
	function handleChangeStateOfLife() {
		if (session?.marks.length) setPendingAction({ type: "replacement" });
		else startReplacement();
	}
	function handleCancel() {
		setPendingAction(undefined);
		if (blocker.state === "blocked") blocker.reset();
	}
	function handleDiscard() {
		if (blocker.state === "blocked") blocker.proceed();
		else if (pendingAction?.type === "selection") {
			examinationSession.clear();
			pendingAction.change();
			setPendingAction(undefined);
		} else startReplacement();
	}
	function handleSelectionCleared(change: () => void) {
		if (session?.marks.length) setPendingAction({ type: "selection", change });
		else {
			examinationSession.clear();
			change();
		}
	}
	return (
		<>
			<Outlet
				context={
					{
						session: replacementCommitted ? undefined : session,
						confirmedStateOfLifeKey: replacementCommitted
							? undefined
							: session?.confirmedStateOfLifeKey,
						onToggleMark: examinationSession.toggleMark,
						onSectionOpened: examinationSession.visitSection,
						onExaminationOpened: examinationSession.visitExamination,
						onChangeStateOfLife: handleChangeStateOfLife,
						onSelectionCleared: handleSelectionCleared,
						onSelectionConfirmed: examinationSession.confirmSelection,
					} satisfies Context
				}
			/>
			<Modal
				opened={Boolean(pendingAction) || blocker.state === "blocked"}
				onClose={handleCancel}
				title="Discard marked reflections?"
				closeButtonProps={{ "aria-label": "Close dialog" }}
				centered
			>
				<Text>Your marked reflections will be lost.</Text>
				<Group mt="md">
					<Button variant="default" onClick={handleCancel}>
						Cancel
					</Button>
					<Button onClick={handleDiscard}>Discard reflections</Button>
				</Group>
			</Modal>
		</>
	);
}
