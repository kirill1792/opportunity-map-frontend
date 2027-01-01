import assert from "node:assert/strict";
import { test } from "node:test";

import { apiRequest } from "../src/api/client.ts";

test("PATCH sends the request body and reads a JSON response", async (t) => {
    const fetchMock = t.mock.method(globalThis, "fetch", async () =>
        Response.json({ id: 1, title: "Updated" }),
    );

    const result = await apiRequest("/opportunities/1", {
        method: "PATCH",
        body: { title: "Updated" },
        devUserId: "7",
    });

    assert.deepEqual(result, { id: 1, title: "Updated" });
    const [url, options] = fetchMock.mock.calls[0].arguments;
    assert.ok(url.endsWith("/opportunities/1"));
    assert.equal(options.method, "PATCH");
    assert.equal(options.body, JSON.stringify({ title: "Updated" }));
    assert.equal(options.headers["X-Dev-User-Id"], "7");
});

test("DELETE with status 204 resolves without parsing an empty body", async (t) => {
    t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 204 }));

    assert.equal(await apiRequest("/opportunities/1", { method: "DELETE" }), undefined);
});

test("validation errors display readable field messages", async (t) => {
    t.mock.method(globalThis, "fetch", async () => Response.json({
        detail: [{ loc: ["body", "title"], msg: "This field cannot be null" }],
    }, { status: 422 }));

    await assert.rejects(apiRequest("/opportunities/1", { method: "PATCH" }), {
        message: "title: This field cannot be null",
    });
});

test("existing error strings and JSON GET responses are preserved", async (t) => {
    const fetchMock = t.mock.method(globalThis, "fetch", async () =>
        Response.json({ detail: "Not found" }, { status: 404 }),
    );

    await assert.rejects(apiRequest("/opportunities/1"), { message: "Not found" });
    fetchMock.mock.mockImplementation(async () => Response.json([{ id: 1 }]));
    assert.deepEqual(await apiRequest("/opportunities"), [{ id: 1 }]);
});
