import type { ReactNode } from "react";
import { Link } from "@heroui/react";
import { buttonVariants, type ButtonVariants } from "@heroui/styles";
import { cn } from "@heroui/react";

interface LinkButtonProps extends ButtonVariants {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
}

export default function LinkButton({
  href,
  children,
  className,
  variant = "primary",
  size = "md",
  isIconOnly,
  fullWidth,
  target,
  rel,
  ...rest
}: LinkButtonProps) {
  return (
    <Link.Root
      href={href}
      target={target}
      rel={rel}
      className={cn(buttonVariants({ variant, size, isIconOnly, fullWidth }), "no-underline", className)}
      {...rest}
    >
      {children}
    </Link.Root>
  );
}
