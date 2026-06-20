import { Loader2 } from "lucide-react";

/** Shown automatically while a page segment is loading. */
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-label="Loading">
      <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
    </div>
  );
}
