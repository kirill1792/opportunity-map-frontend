const API_BASE_URL =
    import.meta.env?.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

type RequestOptions = {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    body?: unknown;
    anonymous?: boolean;
};

export async function apiRequest<T>(
    path: string,
    options: RequestOptions = {},
): Promise<T> {
    const headers: HeadersInit = {
        "Content-Type": "application/json",
    };

    const token = options.anonymous ? null : globalThis.sessionStorage?.getItem("access_token");
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        method: options.method ?? "GET",
        headers,
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

    if (!response.ok) {
        if (response.status === 401 && token && token === sessionStorage.getItem("access_token")) {
            sessionStorage.removeItem("access_token");
            window.dispatchEvent(new Event("auth-expired"));
        }
        let message = "Request failed";

        try {
            const errorBody = await response.json();
            const detail: unknown = errorBody?.detail;

            if (typeof detail === "string" && detail.trim()) {
                message = detail;
            } else if (Array.isArray(detail)) {
                const validationMessages = detail.flatMap((item) => {
                    if (typeof item?.msg !== "string") {
                        return [];
                    }

                    const location = Array.isArray(item.loc)
                        ? item.loc.filter((part: unknown) => part !== "body").join(".")
                        : "";

                    return [location ? `${location}: ${item.msg}` : item.msg];
                });

                if (validationMessages.length > 0) {
                    message = validationMessages.join("; ");
                }
            }
        } catch {
            // ignore non-json error response
        }

        throw new Error(message);
    }

    if (response.status === 204 || response.status === 205) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
}