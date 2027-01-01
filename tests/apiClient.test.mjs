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

    });

    assert.deepEqual(result, { id: 1, title: "Updated" });
    const [url, options] = fetchMock.mock.calls[0].arguments;
    assert.ok(url.endsWith("/opportunities/1"));
    assert.equal(options.method, "PATCH");
    assert.equal(options.body, JSON.stringify({ title: "Updated" }));
    assert.equal(options.headers.Authorization, undefined);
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

test("protected requests use Bearer credentials, public login omits them", async (t) => {
    const original = Object.getOwnPropertyDescriptor(globalThis, "sessionStorage");
    Object.defineProperty(globalThis, "sessionStorage", {
        configurable: true, value: { getItem: () => "test-token" },
    });
    t.after(() => {
        if (original) Object.defineProperty(globalThis, "sessionStorage", original);
        else delete globalThis.sessionStorage;
    });
    const request = t.mock.method(globalThis, "fetch", async () => Response.json({}));
    await apiRequest("/profile/me");
    await apiRequest("/auth/login", { method: "POST", anonymous: true });
    assert.equal(request.mock.calls[0].arguments[1].headers.Authorization, "Bearer test-token");
    assert.equal(request.mock.calls[1].arguments[1].headers.Authorization, undefined);
});
