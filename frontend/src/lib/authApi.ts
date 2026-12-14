export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:8000";

interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  password: string;
  agree_terms: true;
}

export interface AuthenticatedUser {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  created_at: string;
}

export class AuthApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "AuthApiError";
  }
}

async function readResponse(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw new Error("The authentication service returned an invalid response.");
  }
}

function getErrorMessage(result: unknown): string {
  const detail =
    typeof result === "object" && result !== null && "detail" in result
      ? result.detail
      : undefined;
  const message = Array.isArray(detail)
    ? detail
        .map((item) =>
          typeof item === "object" &&
          item !== null &&
          "msg" in item &&
          typeof item.msg === "string"
            ? item.msg
            : "",
        )
        .filter(Boolean)
        .join(" ")
    : typeof detail === "string"
      ? detail
      : "";
  return message || "Unable to authenticate. Please try again.";
}

async function postAuthRequest(
  endpoint: "login" | "register",
  payload: object,
): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/v1/auth/${endpoint}`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const result = await readResponse(response);

  if (!response.ok) {
    throw new AuthApiError(getErrorMessage(result), response.status);
  }
}

export function login(email: string, password: string): Promise<void> {
  return postAuthRequest("login", { email, password });
}

export function register(payload: RegisterPayload): Promise<void> {
  return postAuthRequest("register", payload);
}

export async function logout(): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/v1/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    const result = await readResponse(response);
    throw new AuthApiError(getErrorMessage(result), response.status);
  }
}

function isAuthenticatedUser(value: unknown): value is AuthenticatedUser {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "first_name" in value &&
    typeof value.first_name === "string" &&
    "last_name" in value &&
    typeof value.last_name === "string" &&
    "email" in value &&
    typeof value.email === "string" &&
    "phone" in value &&
    (typeof value.phone === "string" || value.phone === null) &&
    "created_at" in value &&
    typeof value.created_at === "string"
  );
}

export async function getCurrentUser(): Promise<AuthenticatedUser> {
  const response = await fetch(`${API_BASE_URL}/api/v1/auth/me`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });
  const result = await readResponse(response);

  if (!response.ok) {
    throw new AuthApiError(getErrorMessage(result), response.status);
  }

  if (!isAuthenticatedUser(result)) {
    throw new Error("The authentication service returned an invalid user.");
  }
  return result;
}
