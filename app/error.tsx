"use client";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[color:var(--bg)] text-center">
      <div className="rounded-2xl border border-[color:var(--border)] bg-[color:var(--card)] p-6">
        <h2 className="text-2xl font-semibold">Something went wrong</h2>
        <p className="mt-2 max-w-md text-sm text-[color:var(--muted)]">
          {error.message || "An unexpected error occurred."}
        </p>
        <button className="btn-primary mt-4" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </div>
  );
}
