import { data, isRouteErrorResponse } from "react-router";

import type { Route } from "./+types/commandments";

type Commandment = {
  number: number;
  text: string;
};

function isCommandment(value: unknown): value is Commandment {
  return (
    typeof value === "object" &&
    value !== null &&
    "number" in value &&
    typeof value.number === "number" &&
    Number.isInteger(value.number) &&
    "text" in value &&
    typeof value.text === "string"
  );
}

export function meta() {
  return [{ title: "Commandments | Maria" }];
}

export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  const baseUrl = import.meta.env.VITE_MARIA_API_BASE_URL || "http://localhost:3000";
  const apiUrl = baseUrl.replace(/\/+$/, "");

  try {
    const response = await fetch(`${apiUrl}/api/commandments`, {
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
        <ol className="commandments">
          {loaderData.map(({ number, text }) => (
            <li key={number} value={number}>
              {text}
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
