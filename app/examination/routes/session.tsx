import { useState } from "react";
import { Outlet, useOutletContext } from "react-router";
import { loadStateOfLifeCatalog } from "../api";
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
	onSelectionCleared: () => void;
	onSelectionConfirmed: (key: string) => void;
};

export function useExaminationSession() {
	return useOutletContext<ExaminationSession>();
}

export default function Examination() {
	// Leaving the examination routes unmounts this state, including on a fresh visit.
	const [confirmedStateOfLifeKey, setConfirmedStateOfLifeKey] =
		useState<string>();

	function handleSelectionCleared() {
		setConfirmedStateOfLifeKey(undefined);
	}

	function handleSelectionConfirmed(key: string) {
		setConfirmedStateOfLifeKey(key);
	}

	return (
		<Outlet
			context={
				{
					confirmedStateOfLifeKey,
					onSelectionCleared: handleSelectionCleared,
					onSelectionConfirmed: handleSelectionConfirmed,
				} satisfies ExaminationSession
			}
		/>
	);
}
