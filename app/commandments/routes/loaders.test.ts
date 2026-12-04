import { clientLoader as loadDetail } from "./detail";
import { clientLoader as loadList } from "./list";

const request = new Request("http://localhost/commandments");
const commandment = { number: 1, text: "First" };

afterEach(() => vi.unstubAllGlobals());

it("loads a Commandment list from an envelope with metadata", async () => {
	vi.stubGlobal(
		"fetch",
		vi
			.fn()
			.mockResolvedValue(
				Response.json({ data: [commandment], meta: { source: "Maria" } }),
			),
	);
	await expect(loadList({ request } as never)).resolves.toEqual([commandment]);
});

it("loads a Commandment and its empty question collection from envelopes", async () => {
	vi.stubGlobal(
		"fetch",
		vi
			.fn()
			.mockResolvedValueOnce(Response.json({ data: commandment }))
			.mockResolvedValueOnce(Response.json({ data: [], meta: {} })),
	);
	await expect(
		loadDetail({ request, params: { number: "1" } } as never),
	).resolves.toEqual({ commandment, questions: [] });
});

it("loads Examination questions from the detail envelope", async () => {
	const question = {
		id: 1,
		commandmentNumber: 1,
		displayOrder: 1,
		text: "Have I?",
	};
	vi.stubGlobal(
		"fetch",
		vi
			.fn()
			.mockResolvedValueOnce(Response.json({ data: commandment, meta: {} }))
			.mockResolvedValueOnce(Response.json({ data: [question] })),
	);
	await expect(
		loadDetail({ request, params: { number: "1" } } as never),
	).resolves.toEqual({ commandment, questions: [question] });
});

it.each([
	[],
	{},
	{ data: [commandment], meta: null },
	{ data: [{ number: "1", text: "First" }] },
])("rejects a malformed list envelope", async (body) => {
	vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json(body)));
	await expect(loadList({ request } as never)).rejects.toMatchObject({
		init: { status: 503 },
	});
});

it("rejects a malformed question envelope", async () => {
	vi.stubGlobal(
		"fetch",
		vi
			.fn()
			.mockResolvedValueOnce(Response.json({ data: commandment }))
			.mockResolvedValueOnce(Response.json([])),
	);
	await expect(
		loadDetail({ request, params: { number: "1" } } as never),
	).rejects.toMatchObject({ init: { status: 503 } });
});

it("preserves a missing Commandment response", async () => {
	vi.stubGlobal(
		"fetch",
		vi
			.fn()
			.mockResolvedValueOnce(new Response(null, { status: 404 }))
			.mockResolvedValueOnce(Response.json({ data: [] })),
	);
	await expect(
		loadDetail({ request, params: { number: "1" } } as never),
	).rejects.toMatchObject({ status: 404 });
});

it("treats API errors as unavailable", async () => {
	vi.stubGlobal(
		"fetch",
		vi.fn().mockResolvedValue(new Response(null, { status: 500 })),
	);
	await expect(loadList({ request } as never)).rejects.toMatchObject({
		init: { status: 503 },
	});
	await expect(
		loadDetail({ request, params: { number: "1" } } as never),
	).rejects.toMatchObject({ init: { status: 503 } });
});
