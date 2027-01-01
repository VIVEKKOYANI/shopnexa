
"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getDemoUser,
  logoutDemoUser,
  type DemoUser,
} from "@/lib/demo-auth";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("shopnexa-auth-updated", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("shopnexa-auth-updated", callback);
  };
}

function getSnapshot(): DemoUser | null {
  return getDemoUser();
}

function getServerSnapshot(): null {
  return null;
}

export default function AccountContent() {
  const router = useRouter();

  const user = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  function handleLogout() {
    logoutDemoUser();
    window.dispatchEvent(new Event("shopnexa-auth-updated"));
    router.push("/login");
  }

  if (!user) {
    return (
      <section className="account-section">
        <div className="account-card">
          <h1>You are not signed in</h1>
          <p>Sign in or create an account to continue.</p>

          <div className="account-actions">
            <Link href="/login" className="auth-submit">
              Sign in
            </Link>

            <Link href="/register" className="auth-secondary">
              Create account
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="account-section">
      <div className="account-card">
        <span className="auth-eyebrow">MY ACCOUNT</span>

        <h1>Hello, {user.name}!</h1>
        <p>Welcome to your ShopNexa account.</p>

        <div className="account-info">
          <div>
            <span>Name</span>
            <strong>{user.name}</strong>
          </div>

          <div>
            <span>Email address</span>
            <strong>{user.email}</strong>
          </div>
        </div>

        <div className="account-actions">
          <Link href="/products" className="auth-submit">
            Continue shopping
          </Link>

          <button
            onClick={handleLogout}
            className="auth-secondary"
          >
            Sign out
          </button>
        </div>

        <p className="auth-demo-note">
          Demo account: details are stored locally in this browser.
        </p>
      </div>
    </section>
  );
}
