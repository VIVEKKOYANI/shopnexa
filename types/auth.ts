
export interface AuthPayload {
  userId: string;
  role: "customer" | "admin";
}

export interface SafeUser {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
}
