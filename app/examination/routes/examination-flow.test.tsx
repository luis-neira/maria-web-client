import { MantineProvider } from "@mantine/core";
import { act, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import Home from "../../home/routes/home";
import { httpClient } from "../../http/client";
import App from "../../root";

vi.mock("../../http/client", () => ({ httpClient: { getJson: vi.fn() } }));

import { examinationRouteId } from "../route-ids";
import CommonExamination from "./common";
import SpiritualPreparation from "./preparation";
import SelectStateOfLife from "./select";
import Examination, { clientLoader } from "./session";

const categoryPath = "/api/state-of-life-categories";
const statesPath = "/api/states-of-life";

// Public Maria API response fixtures.
const categories = [
	{ key: "clerical-state", title: "Clerical state" },
	{ key: "lay-state", title: "Lay state" },
	{ key: "consecrated-life", title: "Consecrated life" },
];
const states = [
	{ key: "married", stateOfLifeCategoryKey: "lay-state", title: "Married" },
	{ key: "priest", stateOfLifeCategoryKey: "clerical-state", title: "Priest" },
	{ key: "single", stateOfLifeCategoryKey: "lay-state", title: "Single" },
];

function publicCatalogResponse(url: string) {
	switch (new URL(url, "http://localhost").pathname) {
		case categoryPath:
			return { data: categories };
		case statesPath:
			return { data: states };
		default:
			if (url.startsWith("/api/commandments/"))
				return { data: [{ id: 1, text: "First question" }] };
			if (url.startsWith("/api/church-precepts/"))
				return { data: [{ id: 2, text: "Precept question" }] };
			if (url.startsWith("/api/order-of-penance/gospel-sayings/"))
				return { data: [{ id: 3, text: "Gospel question" }] };
			if (url.startsWith("/api/social-teaching-themes/"))
				return { data: [{ id: 4, text: "Social question" }] };
			if (url === "/api/commandments")
				return {
					data: [
						{ number: 1, text: "First commandment" },
						{ number: 2, text: "Second commandment" },
					],
				};
			if (url === "/api/church-precepts")
				return { data: [{ id: 2, text: "First precept" }] };
			if (url === "/api/order-of-penance/prep-questions")
				return { data: [{ id: 3, text: "Preparation question" }] };
			if (url === "/api/order-of-penance/gospel-sayings")
				return { data: [{ id: 3, text: "Gospel saying", citation: "Jn 1:1" }] };
			if (url === "/api/social-teaching-themes")
				return { data: [{ id: 4, title: "Dignity" }] };
			throw new Error(`Unexpected Maria API request: ${url}`);
	}
}

function Loading() {
	return <p role="status">Loading…</p>;
}

function renderExamination(initialUrl = "/") {
	const user = userEvent.setup();
	const router = createMemoryRouter(
		[
			{
				Component: App,
				children: [
					{ path: "/", Component: Home },
					{
						id: examinationRouteId,
						path: "/examination",
						Component: Examination,
						loader: clientLoader,
						HydrateFallback: Loading,
						children: [
							{ index: true, Component: SelectStateOfLife },
							{ path: "preparation", Component: SpiritualPreparation },
							{ path: "common", Component: CommonExamination },
						],
					},
				],
			},
		],
		{ initialEntries: [initialUrl] },
	);

	render(
		<MantineProvider forceColorScheme="light">
			<RouterProvider router={router} />
		</MantineProvider>,
	);

	return { router, user };
}

async function chooseOption(
	user: ReturnType<typeof userEvent.setup>,
	group: string,
	option: string,
) {
	const radio = within(screen.getByRole("group", { name: group })).getByRole(
		"radio",
		{ name: option },
	);
	await user.click(radio);
	return radio;
}

beforeEach(() => {
	vi.mocked(httpClient.getJson).mockImplementation(async (url) =>
		publicCatalogResponse(url),
	);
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
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe("examination flow", () => {
	describe("selecting a state of life", () => {
		it("reveals one category’s choices and clears an incompatible selection", async () => {
			const { user } = renderExamination("/examination");
			await screen.findByRole("radio", { name: "Lay state" });
			expect(screen.getByText("Examination of Conscience")).toBeVisible();
			expect(
				screen.getByRole("heading", {
					name: "Every soul walks a different road.",
				}),
			).toBeVisible();
			expect(
				screen.queryByRole("button", { name: "Continue" }),
			).not.toBeInTheDocument();
			expect(
				screen.queryByRole("group", { name: "State of life" }),
			).not.toBeInTheDocument();

			await chooseOption(user, "Category", "Lay state");
			expect(
				screen.queryByRole("radio", { name: "Priest" }),
			).not.toBeInTheDocument();
			expect(
				screen.queryByRole("button", { name: "Continue" }),
			).not.toBeInTheDocument();

			const married = await chooseOption(user, "State of life", "Married");
			expect(married).toBeChecked();
			expect(await chooseOption(user, "State of life", "Single")).toBeChecked();
			expect(married).not.toBeChecked();
			expect(screen.getByRole("button", { name: "Continue" })).toBeEnabled();

			await chooseOption(user, "Category", "Clerical state");
			expect(screen.getByRole("radio", { name: "Priest" })).not.toBeChecked();
			expect(
				screen.queryByRole("radio", { name: "Single" }),
			).not.toBeInTheDocument();
			expect(
				screen.queryByRole("button", { name: "Continue" }),
			).not.toBeInTheDocument();

			await chooseOption(user, "Category", "Lay state");
			expect(screen.getByRole("radio", { name: "Single" })).not.toBeChecked();

			await chooseOption(user, "Category", "Consecrated life");
			expect(
				screen.getByText("No states of life are available in this category."),
			).toBeVisible();
			expect(
				screen.queryByRole("button", { name: "Continue" }),
			).not.toBeInTheDocument();
		});
	});

	describe("session and navigation", () => {
		it("recovers from an examination content failure when retried", async () => {
			const { user } = renderExamination("/examination");
			await screen.findByRole("radio", { name: "Lay state" });
			await chooseOption(user, "Category", "Clerical state");
			await chooseOption(user, "State of life", "Priest");
			vi.spyOn(console, "warn").mockImplementation(() => {});
			vi.mocked(httpClient.getJson).mockImplementationOnce(async () => {
				throw new TypeError("offline");
			});
			await user.click(screen.getByRole("button", { name: "Continue" }));
			await user.click(
				screen.getByRole("link", { name: "Continue to the examination" }),
			);
			expect(await screen.findByRole("alert")).toHaveTextContent(
				"The examination content could not be loaded.",
			);
			await user.click(screen.getByRole("button", { name: "Try again" }));
			expect(
				await screen.findByRole("button", { name: "Ten Commandments" }),
			).toBeVisible();
		});
		it("lets a visitor choose a collection and navigate its sections offline", async () => {
			const { user } = renderExamination("/examination");
			await screen.findByRole("radio", { name: "Lay state" });
			await chooseOption(user, "Category", "Clerical state");
			await chooseOption(user, "State of life", "Priest");
			await user.click(screen.getByRole("button", { name: "Continue" }));
			await user.click(
				await screen.findByRole("link", {
					name: "Continue to the examination",
				}),
			);
			expect(
				await screen.findByRole("heading", { name: "Your Examination" }),
			).toBeVisible();
			expect(
				await screen.findByRole("button", {
					name: "Ten Commandments",
					description: "Reflect on the commandments.",
				}),
			).toBeVisible();
			await user.click(
				await screen.findByRole("button", { name: "Ten Commandments" }),
			);
			await user.click(
				screen.getByRole("button", { name: "First commandment" }),
			);
			expect(screen.getByText("First question")).toBeVisible();
			vi.mocked(httpClient.getJson).mockRejectedValue(new TypeError("offline"));
			await user.click(screen.getByRole("button", { name: "Next" }));
			expect(
				screen.getByRole("heading", { name: "Second commandment" }),
			).toBeVisible();
			await user.click(screen.getByRole("button", { name: "All sections" }));
			expect(
				screen.getByRole("button", { name: /First commandment.*Visited/ }),
			).toBeVisible();
			await user.click(
				screen.getByRole("link", { name: "Return to preparation" }),
			);
			await user.click(
				screen.getByRole("link", { name: "Continue to the examination" }),
			);
			expect(
				screen.getByRole("button", { name: /First commandment.*Visited/ }),
			).toBeVisible();
			await user.click(
				screen.getByRole("button", { name: "Choose another collection" }),
			);
			await user.click(
				screen.getByRole("button", { name: "Order of Penance" }),
			);
			expect(screen.getByText("Preparation question")).toBeVisible();
		});
		it("offers the opening prayer and guidance during preparation", async () => {
			const { user } = renderExamination("/examination");
			await screen.findByRole("radio", { name: "Lay state" });
			await chooseOption(user, "Category", "Lay state");
			await chooseOption(user, "State of life", "Single");
			await user.click(screen.getByRole("button", { name: "Continue" }));
			expect(
				await screen.findByText(/Come, Holy Ghost, fill the hearts/),
			).toBeVisible();
			expect(
				screen.getByRole("link", { name: "Change state of life" }),
			).toBeVisible();
			expect(
				screen.getByText(/private reminder, never a judgment/),
			).toBeVisible();
		});
		it("opens spiritual preparation using only choice-independent requests and URLs", async () => {
			const { router, user } = renderExamination();
			await user.click(screen.getByRole("link", { name: "Begin Examination" }));
			await screen.findByRole("radio", { name: "Lay state" });
			await chooseOption(user, "Category", "Lay state");
			await chooseOption(user, "State of life", "Married");
			await user.click(screen.getByRole("button", { name: "Continue" }));

			expect(
				await screen.findByRole("heading", { name: "In the presence of God." }),
			).toHaveFocus();
			expect(router.state.location).toMatchObject({
				pathname: "/examination/preparation",
				search: "",
				hash: "",
				state: null,
			});
			await waitFor(() =>
				expect(
					vi
						.mocked(httpClient.getJson)
						.mock.calls.map(([url]) => {
							const { pathname, search, hash } = new URL(
								String(url),
								"http://localhost",
							);
							return pathname + search + hash;
						})
						.sort(),
				).toEqual(
					[
						categoryPath,
						statesPath,
						"/api/commandments",
						"/api/commandments/1/questions",
						"/api/commandments/2/questions",
						"/api/church-precepts",
						"/api/church-precepts/2/questions",
						"/api/order-of-penance/prep-questions",
						"/api/order-of-penance/gospel-sayings",
						"/api/order-of-penance/gospel-sayings/3/questions",
						"/api/social-teaching-themes",
						"/api/social-teaching-themes/4/questions",
					].sort(),
				),
			);
		});
		it.each([
			["Category", "Clerical state"],
			["State of life", "Single"],
		])(
			"clears the confirmed choice when editing %s after going back",
			async (group, option) => {
				const { router, user } = renderExamination("/examination");
				await screen.findByRole("radio", { name: "Lay state" });
				await chooseOption(user, "Category", "Lay state");
				await chooseOption(user, "State of life", "Married");
				await user.click(screen.getByRole("button", { name: "Continue" }));
				await screen.findByRole("heading", { name: "In the presence of God." });

				await act(() => router.navigate(-1));
				expect(screen.getByRole("radio", { name: "Married" })).toBeChecked();
				await chooseOption(user, group, option);
				await act(() => router.navigate(1));

				expect(
					await screen.findByRole("heading", {
						name: "Examination of Conscience",
					}),
				).toBeVisible();
			},
		);
		it("starts fresh after Home even when session storage is unavailable", async () => {
			vi.spyOn(window, "sessionStorage", "get").mockImplementation(() => {
				throw new DOMException("Storage unavailable", "SecurityError");
			});
			const { user } = renderExamination("/examination");
			await screen.findByRole("radio", { name: "Lay state" });
			await chooseOption(user, "Category", "Lay state");
			await chooseOption(user, "State of life", "Married");
			await user.click(screen.getByRole("button", { name: "Continue" }));
			await screen.findByRole("heading", { name: "In the presence of God." });
			await user.click(
				screen.getByRole("link", { name: "Close examination and return home" }),
			);
			expect(
				screen.queryByRole("link", {
					name: "Close examination and return home",
				}),
			).not.toBeInTheDocument();
			await user.click(
				await screen.findByRole("link", { name: "Begin Examination" }),
			);

			expect(
				await screen.findByRole("radio", { name: "Lay state" }),
			).not.toBeChecked();
			expect(
				screen.queryByRole("group", { name: "State of life" }),
			).not.toBeInTheDocument();
			expect(
				screen.queryByRole("button", { name: "Continue" }),
			).not.toBeInTheDocument();
		});
		it("returns Home when preparation is opened without an in-memory session", async () => {
			renderExamination("/examination/preparation");

			expect(
				await screen.findByRole("heading", {
					name: "Examination of Conscience",
				}),
			).toBeVisible();
		});
	});

	describe("catalog refreshes and failures", () => {
		it("keeps the confirmed choice when catalog revalidation fails", async () => {
			const { router, user } = renderExamination("/examination");
			await screen.findByRole("radio", { name: "Lay state" });
			await chooseOption(user, "Category", "Lay state");
			await chooseOption(user, "State of life", "Married");
			await user.click(screen.getByRole("button", { name: "Continue" }));
			await screen.findByRole("heading", { name: "In the presence of God." });

			vi.spyOn(console, "warn").mockImplementationOnce(() => {});
			vi.mocked(httpClient.getJson).mockRejectedValueOnce(
				new TypeError("Failed to fetch"),
			);
			await act(() => router.revalidate());

			expect(
				screen.getByRole("heading", { name: "In the presence of God." }),
			).toBeVisible();

			await act(() => router.navigate(-1));
			expect(screen.getByRole("alert")).toHaveTextContent(
				"State of life options could not be loaded.",
			);
			await user.click(screen.getByRole("button", { name: "Try again" }));

			expect(
				await screen.findByRole("radio", { name: "Married" }),
			).toBeChecked();
		});
		it("keeps the draft category when a refresh removes the edited state of life", async () => {
			const { router, user } = renderExamination("/examination");
			await screen.findByRole("radio", { name: "Lay state" });
			await chooseOption(user, "Category", "Lay state");
			await chooseOption(user, "State of life", "Married");
			await user.click(screen.getByRole("button", { name: "Continue" }));
			await screen.findByRole("heading", { name: "In the presence of God." });

			await act(() => router.navigate(-1));
			await chooseOption(user, "State of life", "Single");
			vi.mocked(httpClient.getJson).mockImplementation(async (input) => {
				const url = String(input);
				if (new URL(url, "http://localhost").pathname === statesPath) {
					return { data: states.filter(({ key }) => key !== "single") };
				}
				return publicCatalogResponse(url);
			});
			await act(() => router.revalidate());

			expect(screen.getByRole("radio", { name: "Lay state" })).toBeChecked();
			expect(
				screen.queryByRole("radio", { name: "Single" }),
			).not.toBeInTheDocument();
			expect(
				screen.queryByRole("button", { name: "Continue" }),
			).not.toBeInTheDocument();
		});
		it("offers a retry when the catalog data is not an array", async () => {
			vi.spyOn(console, "warn").mockImplementationOnce(() => {});
			vi.mocked(httpClient.getJson).mockResolvedValueOnce({
				data: null,
			});
			const { user } = renderExamination("/examination");

			expect(await screen.findByRole("alert")).toHaveTextContent(
				"State of life options could not be loaded.",
			);
			await user.click(screen.getByRole("button", { name: "Try again" }));

			expect(
				await screen.findByRole("radio", { name: "Lay state" }),
			).toBeVisible();
		});
		it("propagates an aborted catalog request instead of treating it as a load failure", async () => {
			const controller = new AbortController();
			const failure = new Error("aborted");
			vi.mocked(httpClient.getJson).mockImplementation(
				(_path, signal) =>
					new Promise((_resolve, reject) => {
						signal.addEventListener("abort", () => reject(failure));
					}),
			);
			const result = clientLoader({
				request: new Request("http://localhost/examination", {
					signal: controller.signal,
				}),
			});
			controller.abort();
			await expect(result).rejects.toBe(failure);
		});
	});
});
