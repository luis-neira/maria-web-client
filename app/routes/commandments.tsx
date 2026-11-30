import { data, href, isRouteErrorResponse, Link } from "react-router";

import { commandmentsUrl, isCommandment } from "../commandments-api";
import type { Route } from "./+types/commandments";

export function meta() {
  return [{ title: "Commandments | Maria" }];
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  try {
    const response = await fetch(commandmentsUrl, {
      signal: request.signal,
    });

    if (!response.ok) {
      throw new Error(`Maria API returned HTTP ${response.status}`);
    }

    const commandments: unknown = await response.json();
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
      <h1>Commandments</h1>
      {loaderData.length === 0 ? (
        <p>No Commandments are available.</p>
      ) : (
        <ol className="reading-list">
          {loaderData.map(({ number, text }) => (
            <li key={number} value={number}>
              <Link to={href("/commandments/:number", { number: String(number) })}>
                {text}
              </Link>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const message =
    isRouteErrorResponse(error) && error.status === 503
      ? "The Maria API is unavailable."
      : "Could not display Commandments.";

  return (
    <>
      <h1>Commandments</h1>
      <p role="alert">{message} Refresh the page to try again.</p>
    </>
  );
}
