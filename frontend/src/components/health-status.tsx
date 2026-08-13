"use client";

import { useEffect, useState } from "react";

type HealthState = "idle" | "loading" | "connected" | "error";

type HealthResponse = {
  status: string;
};

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

export function HealthStatus() {
  const [state, setState] = useState<HealthState>("loading");
  const [message, setMessage] = useState("Checking backend connection...");

  useEffect(() => {
    let isMounted = true;

    async function checkHealth() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/health`, {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Health check failed with status ${response.status}`);
        }

        const data = (await response.json()) as HealthResponse;

        if (!isMounted) {
          return;
        }

        if (data.status === "ok") {
          setState("connected");
          setMessage("Backend connection: connected");
          return;
        }

        setState("error");
        setMessage("Backend connection: unexpected response");
      } catch {
        if (!isMounted) {
          return;
        }

        setState("error");
        setMessage("Backend connection: unavailable");
      }
    }

    void checkHealth();

    return () => {
      isMounted = false;
    };
  }, []);

  const colorClass =
    state === "connected"
      ? "text-emerald-700"
      : state === "error"
        ? "text-red-700"
        : "text-slate-600";

  return (
    <p className={`text-sm font-medium ${colorClass}`}>
      {message}
      <span className="block text-xs text-slate-500">
        API base URL: {apiBaseUrl}
      </span>
    </p>
  );
}

