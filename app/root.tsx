import "@mantine/core/styles.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/inter";
import "./navigation.css";

import {
	Code,
	ColorSchemeScript,
	Container,
	MantineProvider,
	mantineHtmlProps,
	Text,
	Title,
	useComputedColorScheme,
	useMantineColorScheme,
} from "@mantine/core";
import { ViewTransition } from "react";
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
import appearanceStyles from "./appearance.module.css";
import navigationStyles from "./navigation.module.css";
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
				{/* Align the prerendered appearance radios with ColorSchemeScript before hydration. */}
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: This script is a constant and contains no user input.
					dangerouslySetInnerHTML={{
						__html: `document.querySelectorAll('[data-appearance-control] input').forEach(function (input) { input.checked = input.value === document.documentElement.getAttribute('data-mantine-color-scheme'); });`,
					}}
				/>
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
			<AppearanceControl />
			{state === "loading" && <LoadingPage pending />}
			<ViewTransition>
				<Outlet />
			</ViewTransition>
		</>
	);
}

export function HydrateFallback() {
	return (
		<>
			<AppearanceControl />
			<LoadingPage />
		</>
	);
}

function AppearanceControl() {
	const scheme = useComputedColorScheme("light", {
		getInitialValueInEffect: false,
	});
	const { setColorScheme } = useMantineColorScheme();

	function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
		setColorScheme(event.currentTarget.value === "dark" ? "dark" : "light");
	}

	return (
		<fieldset
			className={appearanceStyles["appearance-control"]}
			data-appearance-control
		>
			<legend>Appearance</legend>
			{(["light", "dark"] as const).map((value) => (
				<label key={value}>
					<input
						type="radio"
						name="appearance"
						value={value}
						checked={scheme === value}
						onChange={handleChange}
					/>
					<span>{value === "light" ? "Light" : "Dark"}</span>
				</label>
			))}
		</fieldset>
	);
}

function LoadingPage({ pending = false }: { pending?: boolean }) {
	return (
		<Text
			component="p"
			role="status"
			className={pending ? navigationStyles.navigationStatus : undefined}
			pos={pending ? "fixed" : "sticky"}
			top={pending ? undefined : 0}
			bg="var(--mantine-color-body)"
			mb={pending ? undefined : "md"}
		>
			Loading…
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
