import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import Home from "./home";

it("welcomes visitors and opens the available Ten Commandments path", async () => {
	vi.stubGlobal(
		"matchMedia",
		vi.fn().mockReturnValue({
			matches: false,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
		}),
	);
	const router = createMemoryRouter([
		{ path: "/", element: <Home /> },
		{ path: "/commandments", element: <h1>Commandments</h1> },
	]);
	render(
		<MantineProvider forceColorScheme="light">
			<RouterProvider router={router} />
		</MantineProvider>,
	);

	expect(screen.getByText("Pax vobiscum")).toBeInTheDocument();
	expect(
		screen.getByRole("heading", { name: "Examination of Conscience" }),
	).toBeInTheDocument();
	expect(
		screen.getByText(
			"Of all the journeys you may undertake, none is greater than the journey toward God.",
		),
	).toBeInTheDocument();
	expect(
		screen.getByText(
			"A Catholic guide to examining your conscience in the light of the faith.",
		),
	).toBeInTheDocument();
	const link = screen.getByRole("link", { name: "The Ten Commandments" });
	expect(link).toHaveAttribute("href", "/commandments");
	fireEvent.click(link);
	expect(
		await screen.findByRole("heading", { name: "Commandments" }),
	).toBeInTheDocument();
});

it("moves focus between menu links with bounded arrow keys", () => {
	const router = createMemoryRouter([{ path: "/", element: <Home /> }]);
	render(
		<MantineProvider forceColorScheme="light">
			<RouterProvider router={router} />
		</MantineProvider>,
	);
	const menu = screen.getByRole("navigation", { name: "Explore" });
	const first = screen.getByRole("link", { name: "The Ten Commandments" });
	const second = first.cloneNode(true) as HTMLAnchorElement;
	second.href = "/another-path";
	menu.appendChild(second);

	expect(first).not.toHaveFocus();
	first.focus();
	fireEvent.keyDown(first, { key: "ArrowUp" });
	expect(first).toHaveFocus();
	fireEvent.keyDown(first, { key: "ArrowDown" });
	expect(second).toHaveFocus();
	fireEvent.keyDown(second, { key: "ArrowDown" });
	expect(second).toHaveFocus();
	fireEvent.keyDown(second, { key: "ArrowUp" });
	expect(first).toHaveFocus();
	expect(router.state.location.pathname).toBe("/");
});

it("opens the available path when session storage is unavailable", async () => {
	vi.stubGlobal(
		"matchMedia",
		vi.fn().mockReturnValue({
			matches: false,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
		}),
	);
	const storage = vi
		.spyOn(window, "sessionStorage", "get")
		.mockImplementation(() => {
			throw new DOMException("Storage unavailable", "SecurityError");
		});
	try {
		const router = createMemoryRouter([
			{ path: "/", element: <Home /> },
			{ path: "/commandments", element: <h1>Commandments</h1> },
		]);
		render(
			<MantineProvider forceColorScheme="light">
				<RouterProvider router={router} />
			</MantineProvider>,
		);
		fireEvent.click(screen.getByRole("link", { name: "The Ten Commandments" }));
		expect(
			await screen.findByRole("heading", { name: "Commandments" }),
		).toBeInTheDocument();
	} finally {
		storage.mockRestore();
		vi.unstubAllGlobals();
	}
});
