import "@mantine/core/styles.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/inter";

import {
	Code,
	ColorSchemeScript,
	Container,
	MantineProvider,
	mantineHtmlProps,
	Text,
	Title,
} from "@mantine/core";
import {
	isRouteErrorResponse,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	useNavigation,
} from "react-router";

import type { Route } from "./+types/root";
import { cssVariablesResolver, theme } from "./theme";

export function meta() {
	return [{ title: "Commandments" }];
}

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" {...mantineHtmlProps}>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<ColorSchemeScript defaultColorScheme="auto" />
				<Meta />
				<Links />
			</head>
			<body>
				<MantineProvider
					defaultColorScheme="auto"
					theme={theme}
					cssVariablesResolver={cssVariablesResolver}
				>
					<Container
						component="main"
						size="40rem"
						pt="clamp(2rem, 8vw, 5rem)"
						pb="xl"
						style={{ overflowWrap: "anywhere" }}
					>
						{children}
					</Container>
				</MantineProvider>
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
		<Text
			component="p"
			role="status"
			pos="sticky"
			top={0}
			bg="var(--mantine-color-body)"
			mb="md"
		>
			Loading Commandments…
		</Text>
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
			<Title mb="md">{message}</Title>
			<Text component="p">{details}</Text>
			{stack && (
				<Code block mt="md" p="md">
					{stack}
				</Code>
			)}
		</>
	);
}
