import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { cssVariablesResolver, theme } from "../theme";
import Commandment from "./commandment";
import Commandments from "./commandments";

it("lets a reader open a Commandment, read its questions, and return to the list", async () => {
	vi.stubGlobal(
		"matchMedia",
		vi.fn().mockReturnValue({
			matches: false,
			addEventListener: vi.fn(),
			removeEventListener: vi.fn(),
		}),
	);
	const commandment = { number: 1, text: "The first Commandment" };
	const router = createMemoryRouter(
		[
			{
				path: "/commandments",
				// Route modules receive these values from React Router in the running app.
				element: (
					<Commandments
						loaderData={[commandment]}
						params={{}}
						matches={[] as never}
					/>
				),
			},
			{
				path: "/commandments/:number",
				element: (
					<Commandment
						loaderData={{
							commandment,
							questions: [{ id: 1, text: "A question to consider?" }],
						}}
						params={{ number: "1" }}
						matches={[] as never}
					/>
				),
			},
		],
		{ initialEntries: ["/commandments"] },
	);
	render(
		<MantineProvider
			theme={theme}
			cssVariablesResolver={cssVariablesResolver}
			forceColorScheme="light"
		>
			<RouterProvider router={router} />
		</MantineProvider>,
	);

	fireEvent.click(screen.getByRole("link", { name: "The first Commandment" }));
	expect(
		await screen.findByRole("heading", { name: "The first Commandment" }),
	).toBeInTheDocument();
	expect(screen.getByText("A question to consider?")).toBeInTheDocument();
	fireEvent.click(screen.getByRole("link", { name: "All Commandments" }));
	expect(
		await screen.findByRole("heading", { name: "Commandments" }),
	).toBeInTheDocument();
});
