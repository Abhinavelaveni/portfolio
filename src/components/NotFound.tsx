import { EmptyState } from "@heroui/react";
import { FiCompass } from "react-icons/fi";
import LinkButton from "./LinkButton";

export default function NotFound() {
  return (
    <div className="flex min-h-svh items-center justify-center px-6">
      <EmptyState.Root className="max-w-md text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-accent/12 text-accent">
          <FiCompass className="size-7" aria-hidden />
        </span>
        <h1 className="font-display mt-6 text-2xl font-semibold text-foreground sm:text-3xl">
          Looks like you&apos;ve wandered into an undefined route.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-foreground/55">
          The page you're looking for doesn't exist, or may have moved. Let's get you back on track.
        </p>
        <div className="mt-8">
          <LinkButton href="/" variant="primary">
            Go Home
          </LinkButton>
        </div>
      </EmptyState.Root>
    </div>
  );
}
