import { Anchor, List, Text, Title } from "@mantine/core";
import { data, isRouteErrorResponse, Link } from "react-router";

import { commandmentsUrl, isCommandment, isEnvelope } from "../api";
import type { Route } from "./+types/detail";

type ExaminationQuestion = {
	id: number;
	text: string;
};

function isExaminationQuestion(value: unknown): value is ExaminationQuestion {
	return (
		typeof value === "object" &&
		value !== null &&
		"id" in value &&
		typeof value.id === "number" &&
		Number.isInteger(value.id) &&
		"text" in value &&
		typeof value.text === "string"
	);
}

export function meta({ params }: Route.MetaArgs) {
	return [{ title: `Commandment ${params.number} | Commandments` }];
}

export async function clientLoader({
	params,
	request,
}: Route.ClientLoaderArgs) {
	if (!/^(?:[1-9]|10)$/.test(params.number)) {
		throw data(null, { status: 400 });
	}

	const url = `${commandmentsUrl}/${params.number}`;
	const options = { signal: request.signal };
	try {
		const [commandmentResponse, questionsResponse] = await Promise.all([
			fetch(url, options),
			fetch(`${url}/questions`, options),
		]);

		if (commandmentResponse.status === 404) {
			throw new Response(null, { status: 404 });
		}
		if (!commandmentResponse.ok || !questionsResponse.ok) {
			throw new Error(
				"Could not load the Commandment and its Examination questions",
			);
		}

		const [commandmentEnvelope, questionsEnvelope]: [unknown, unknown] =
			await Promise.all([commandmentResponse.json(), questionsResponse.json()]);
		if (!isEnvelope(commandmentEnvelope) || !isEnvelope(questionsEnvelope)) {
			throw new Error("Maria API returned an invalid envelope");
		}
		const commandment = commandmentEnvelope.data;
		const questions = questionsEnvelope.data;
		if (
			!isCommandment(commandment) ||
			!Array.isArray(questions) ||
			!questions.every(isExaminationQuestion)
		) {
			throw new Error(
				"Maria API returned an invalid Commandment or question list",
			);
		}

		return { commandment, questions };
	} catch (error) {
		if (request.signal.aborted || error instanceof Response) {
			throw error;
		}
		throw data(null, { status: 503 });
	}
}

export default function Commandment({ loaderData }: Route.ComponentProps) {
	const { commandment, questions } = loaderData;

	return (
		<>
			<AllCommandmentsLink />
			<Title mb="md">{commandment.text}</Title>
			<Title order={2} mb="sm">
				Examination questions
			</Title>
			{questions.length === 0 ? (
				<Text component="p">
					This Commandment has no Examination questions.
				</Text>
			) : (
				<List type="ordered" withPadding spacing="md">
					{questions.map(({ id, text }) => (
						<List.Item key={id}>{text}</List.Item>
					))}
				</List>
			)}
		</>
	);
}

export function ErrorBoundary({ error, params }: Route.ErrorBoundaryProps) {
	const status = isRouteErrorResponse(error) ? error.status : undefined;
	let message = "Could not display the Commandment.";

	switch (status) {
		case 400:
			message = "Enter a Commandment number from 1 to 10.";
			break;
		case 404:
			message = `Commandment ${params.number} was not found.`;
			break;
		case 503:
			message =
				"This Commandment is temporarily unavailable. Refresh the page to try again.";
			break;
	}

	return (
		<>
			<AllCommandmentsLink />
			<Title mb="md">Commandment</Title>
			<Text component="p" role="alert">
				{message}
			</Text>
		</>
	);
}

function AllCommandmentsLink() {
	return (
		<Text component="p" mb="md">
			<Anchor component={Link} to="/commandments" underline="always">
				All Commandments
			</Anchor>
		</Text>
	);
}
