export const getLoggedInUser = async () => {
  try {
    const res = await fetch("/api/auth", {
      method: "GET",
      credentials: "include",
    });

    // The auth route returns plain text (for example "UnAuthorized") for
    // unauthenticated users. Parsing it as JSON throws an English SyntaxError,
    // which then breaks every request using the auth interceptor.
    if (!res.ok) return null;

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) return null;

    const token: { token: string; expireDate: Date } = await res.json();

    return token?.token ? token : null;
  } catch {
    return null;
  }
};
