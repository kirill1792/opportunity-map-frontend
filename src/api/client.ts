const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

type RequestOptions = {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    body?: unknown;
    devUserId?: string | null;
};

export async function apiRequest<T>(
    path: string,
    options: RequestOptions = {},
): Promise<T> {
    const headers: HeadersInit = {
        "Content-Type": "application/json",
    };

    if (options.devUserId) {
        headers["X-Dev-User-Id"] = options.devUserId;
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        method: options.method ?? "GET",
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined,
    });

    if (!response.ok) {
        let message = "Request failed";

        try {
            const errorBody = await response.json();
            message = errorBody.detail ?? message;
        } catch {
            // ignore non-json error response
        }

        throw new Error(message);
    }

    return response.json() as Promise<T>;
}