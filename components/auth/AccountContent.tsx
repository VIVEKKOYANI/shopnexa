
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  getCurrentUser,
  logoutFromApi,
  type AuthUser,
} from "@/lib/auth-client";

export default function AccountContent() {
  const router = useRouter();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      try {
        const currentUser = await getCurrentUser();

        if (active) {
          setUser(currentUser);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load account."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    try {
      setLoggingOut(true);
      await logoutFromApi();

      router.replace("/login");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Logout failed. Please try again."
      );
      setLoggingOut(false);
    }
  }

  if (loading) {
    return (
      <div className="account-loading">
        Loading your account...
      </div>
    );
  }

  if (!user) {
    return (
      <section className="account-section">
        <div className="account-card">
          <h1>Please sign in</h1>
          <p>Your account information is not available.</p>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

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

          <div>
            <span>Account role</span>
            <strong>{user.role || "Customer"}</strong>
          </div>
        </div>

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        <div className="account-actions">
          <Link href="/products" className="auth-submit">
            Continue shopping
          </Link>

          <button
            onClick={handleLogout}
            className="auth-secondary"
            disabled={loggingOut}
          >
            {loggingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </div>
    </section>
  );
}
