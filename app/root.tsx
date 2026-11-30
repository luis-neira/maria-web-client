import '@mantine/core/styles.css';
import "./app.css";

import {
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	useNavigation,
} from "react-router";
import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';

import type { Route } from "./+types/root";

export function meta() {
	return [{ title: "Maria" }];
}

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" {...mantineHtmlProps}>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<ColorSchemeScript />
				<Meta />
				<Links />
			</head>
			<body>
				<main className="reading-page">{children}</main>
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	const { state } = useNavigation();

	return (
		<>
			{state === "loading" && <LoadingCommandments />}
			<Outlet />
		</>
	);
}

export function HydrateFallback() {
	return <LoadingCommandments />;
}

function LoadingCommandments() {
	return (
		<p className="navigation-status" role="status">
			Loading Commandments…
		</p>
	);
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let message = "Oops!";
	let details = "An unexpected error occurred.";
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "404" : "Error";
		details =
			error.status === 404
				? "The requested page could not be found."
				: error.statusText || details;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	return (
		<>
			<h1>{message}</h1>
			<p>{details}</p>
			{stack && (
				<pre className="w-full p-4 overflow-x-auto">
					<code>{stack}</code>
				</pre>
			)}
		</>
	);
}
