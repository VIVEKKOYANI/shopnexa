
export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role?: string;
};

type ApiErrors = {
  formErrors?: string[];
  fieldErrors?: Record<string, string[]>;
};

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
  errors?: ApiErrors | string[] | string;
};

function getApiErrorMessage(
  errors: ApiResponse<unknown>["errors"]
): string {
  if (!errors) return "";

  if (typeof errors === "string") {
    return errors;
  }

  if (Array.isArray(errors)) {
    return errors
      .map((error) =>
        typeof error === "string" ? error : ""
      )
      .filter(Boolean)
      .join(", ");
  }

  const messages: string[] = [];

  if (Array.isArray(errors.formErrors)) {
    messages.push(...errors.formErrors);
  }

  if (errors.fieldErrors) {
    Object.values(errors.fieldErrors).forEach((fieldMessages) => {
      if (Array.isArray(fieldMessages)) {
        messages.push(...fieldMessages);
      }
    });
  }

  return messages.join(", ");
}

async function authRequest<T>(
  endpoint: string,
  body?: Record<string, string>
): Promise<ApiResponse<T>> {
  const response = await fetch(endpoint, {
    method: body !== undefined ? "POST" : "GET",
    headers:
      body !== undefined
        ? { "Content-Type": "application/json" }
        : undefined,
    credentials: "include",
    cache: "no-store",
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const result = (await response.json().catch(() => null)) as
    | ApiResponse<T>
    | null;

  if (!response.ok || !result?.success) {
    const validationMessage = getApiErrorMessage(result?.errors);

    throw new Error(
      validationMessage ||
        result?.message ||
        `Request failed (${response.status})`
    );
  }

  return result;
}

function extractUser(data: unknown): AuthUser {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid user response from server.");
  }

  const record = data as Record<string, unknown>;

  const candidate =
    record.user && typeof record.user === "object"
      ? (record.user as Record<string, unknown>)
      : record;

  const id =
    typeof candidate.id === "string"
      ? candidate.id
      : typeof candidate._id === "string"
        ? candidate._id
        : null;

  if (
    !id ||
    typeof candidate.name !== "string" ||
    typeof candidate.email !== "string"
  ) {
    throw new Error("User information is missing in API response.");
  }

  return {
    id,
    name: candidate.name,
    email: candidate.email,
    role:
      typeof candidate.role === "string"
        ? candidate.role
        : undefined,
  };
}

export async function registerWithApi(input: {
  name: string;
  email: string;
  password: string;
}) {
  return authRequest<unknown>("/api/auth/register", input);
}

export async function loginWithApi(input: {
  email: string;
  password: string;
}) {
  const result = await authRequest<unknown>(
    "/api/auth/login",
    input
  );

  if (!result.data) {
    throw new Error("User information was not returned.");
  }

  return {
    ...result,
    data: extractUser(result.data),
  };
}

export async function getCurrentUser(): Promise<AuthUser> {
  const result = await authRequest<unknown>("/api/auth/me");

  if (!result.data) {
    throw new Error("User information was not returned.");
  }

  return extractUser(result.data);
}

export async function logoutFromApi() {
  return authRequest<unknown>("/api/auth/logout", {});
}