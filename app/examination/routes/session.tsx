import { useState } from "react";
import { Outlet, useLoaderData, useOutletContext } from "react-router";
import { loadStateOfLifeCatalog, type StateOfLife } from "../api";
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
	catalog: Awaited<ReturnType<typeof clientLoader>>["catalog"];
	selection: StateOfLife | undefined;
	setSelection: (key: string | undefined) => void;
};

export function useExaminationSession() {
	return useOutletContext<ExaminationSession>();
}

export default function Examination() {
	const { catalog } = useLoaderData<typeof clientLoader>();
	// Leaving the examination routes unmounts this state, including on a fresh visit.
	const [stateOfLifeKey, setSelection] = useState<string>();
	const selection = catalog?.statesOfLife.find(
		(state) => state.key === stateOfLifeKey,
	);

	return (
		<Outlet
			context={
				{ catalog, selection, setSelection } satisfies ExaminationSession
			}
		/>
	);
}
