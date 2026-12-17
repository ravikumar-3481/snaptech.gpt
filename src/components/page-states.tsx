import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";

export function LoadingResources() {
  return (
    <div role="status" className="mx-auto max-w-5xl px-4 py-24 text-center sm:px-6">
      <div className="mx-auto mb-5 size-9 animate-spin rounded-full border-4 border-muted border-t-primary" />
      <p className="text-muted-foreground">Loading resources…</p>
    </div>
  );
}

export function FriendlyNotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <p className="font-display text-7xl italic text-foreground">
        <span className="marker px-2">404</span>
      </p>
      <h1 className="mt-6 font-display text-4xl italic text-foreground">Oops, nothing here</h1>
      <p className="mt-3 text-muted-foreground">
        This link may have moved or the reel is still on its way. All my resources are waiting on the
        home page, though!
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold btn-green hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Take me home
      </Link>
    </div>
  );
}

export function FriendlyError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-display text-4xl italic text-foreground">Hmm, that didn't load</h1>
      <p className="mt-3 text-muted-foreground">Something hiccuped on my side. Give it another go?</p>
      <button
        type="button"
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className="mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold btn-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Try again
      </button>
    </div>
  );
}
