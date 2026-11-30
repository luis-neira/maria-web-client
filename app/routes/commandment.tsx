import { data, isRouteErrorResponse, Link } from "react-router";

import { commandmentsUrl, isCommandment } from "../commandments-api";
import type { Route } from "./+types/commandment";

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
  return [{ title: `Commandment ${params.number} | Maria` }];
}

export async function clientLoader({ params, request }: Route.ClientLoaderArgs) {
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
      throw new Error("Could not load the Commandment and its Examination questions");
    }

    const [commandment, questions]: [unknown, unknown] = await Promise.all([
      commandmentResponse.json(),
      questionsResponse.json(),
    ]);
    if (
      !isCommandment(commandment) ||
      !Array.isArray(questions) ||
      !questions.every(isExaminationQuestion)
    ) {
      throw new Error("Maria API returned an invalid Commandment or question list");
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
      <h1>{commandment.text}</h1>
      <h2 className="examination-heading">Examination questions</h2>
      {questions.length === 0 ? (
        <p>This Commandment has no Examination questions.</p>
      ) : (
        <ol className="reading-list">
          {questions.map(({ id, text }) => (
            <li key={id}>{text}</li>
          ))}
        </ol>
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
      message = "The Maria API is unavailable. Refresh the page to try again.";
      break;
  }

  return (
    <>
      <AllCommandmentsLink />
      <h1>Commandment</h1>
      <p role="alert">{message}</p>
    </>
  );
}

function AllCommandmentsLink() {
  return (
    <p className="back-link">
      <Link to="/commandments">All Commandments</Link>
    </p>
  );
}
