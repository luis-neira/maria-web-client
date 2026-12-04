import { Anchor, List, Text, Title } from "@mantine/core";
import { data, href, isRouteErrorResponse, Link } from "react-router";

import { commandmentsUrl, isCommandment, isEnvelope } from "../api";
import type { Route } from "./+types/list";

export function meta() {
	return [{ title: "Commandments" }];
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
	try {
		const response = await fetch(commandmentsUrl, {
			signal: request.signal,
		});

		if (!response.ok) {
			throw new Error(`Maria API returned HTTP ${response.status}`);
		}

		const envelope: unknown = await response.json();
		if (!isEnvelope(envelope)) {
			throw new Error("Maria API returned an invalid envelope");
		}
		const commandments = envelope.data;
		if (!Array.isArray(commandments) || !commandments.every(isCommandment)) {
			throw new Error("Maria API returned an invalid Commandments list");
		}

		return commandments;
	} catch (error) {
		if (request.signal.aborted) {
			throw error;
		}
		throw data(null, { status: 503 });
	}
}

export default function Commandments({ loaderData }: Route.ComponentProps) {
	return (
		<>
			<Title mb="md">Commandments</Title>
			{loaderData.length === 0 ? (
				<Text component="p">No Commandments are available.</Text>
			) : (
				<List type="ordered" withPadding spacing="md">
					{loaderData.map(({ number, text }) => (
						<List.Item key={number} value={number}>
							<Anchor
								component={Link}
								to={href("/commandments/:number", { number: String(number) })}
								underline="always"
							>
								{text}
							</Anchor>
						</List.Item>
					))}
				</List>
			)}
		</>
	);
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	const message =
		isRouteErrorResponse(error) && error.status === 503
			? "Commandments are temporarily unavailable."
			: "Could not display Commandments.";

	return (
		<>
			<Title mb="md">Commandments</Title>
			<Text component="p" role="alert">
				{message} Refresh the page to try again.
			</Text>
		</>
	);
}
