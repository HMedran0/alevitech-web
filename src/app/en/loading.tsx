import { LoaderContent } from "@/components/marca/LoaderMark";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className="flex min-h-[70dvh] flex-col items-center justify-center gap-6 p-6"
    >
      <LoaderContent lang="en" mensaje="Loading the page…" />
    </div>
  );
}
