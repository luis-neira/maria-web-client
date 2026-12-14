import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import Home from "./home";

beforeEach(() => {
	vi.stubGlobal(
		"matchMedia",
		vi.fn().mockReturnValue({
			matches: false,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
		}),
	);
});

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("Home", () => {
	it("preserves the Home welcome and offers a single examination entry", async () => {
		const router = createMemoryRouter([
			{ path: "/", element: <Home /> },
			{ path: "/examination", element: <h1>Choose your state of life</h1> },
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
		expect(screen.getAllByRole("link")).toHaveLength(1);
		fireEvent.click(screen.getByRole("link", { name: "Begin Examination" }));
		expect(
			await screen.findByRole("heading", { name: "Choose your state of life" }),
		).toBeInTheDocument();
	});
});
