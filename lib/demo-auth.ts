
export type DemoUser = {
  name: string;
  email: string;
};

const USER_KEY = "shopnexa-demo-user";
const SESSION_KEY = "shopnexa-demo-session";

export function getDemoUser(): DemoUser | null {
  if (typeof window === "undefined") return null;

  const value = localStorage.getItem(SESSION_KEY);
  if (!value) return null;

  try {
    return JSON.parse(value) as DemoUser;
  } catch {
    return null;
  }
}

export function registerDemoUser(user: DemoUser): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function loginDemoUser(email: string): DemoUser {
  const savedUser = localStorage.getItem(USER_KEY);

  let user: DemoUser;

  if (savedUser) {
    const parsed = JSON.parse(savedUser) as DemoUser;
    user = parsed.email.toLowerCase() === email.toLowerCase()
      ? parsed
      : { name: email.split("@")[0], email };
  } else {
    user = { name: email.split("@")[0], email };
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export function logoutDemoUser(): void {
  localStorage.removeItem(SESSION_KEY);
}
