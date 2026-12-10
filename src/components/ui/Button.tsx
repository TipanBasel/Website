"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-white shadow-soft hover:bg-sage-700",
  secondary: "bg-white text-ink border border-ink/10 shadow-soft hover:border-sage-400 hover:text-sage-700",
  ghost: "text-ink hover:bg-ink/5",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  size?: "md" | "lg";
  ariaLabel?: string;
};

const MotionLink = motion.create(Link);

/** Link styled as a button with a subtle press/hover animation. */
export default function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external,
  size = "md",
  ariaLabel,
}: Props) {
  const sizing = size === "lg" ? "px-6 py-3.5 text-[15px]" : "px-5 py-2.5 text-sm";
  const cls = `focus-ring group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-300 ${sizing} ${styles[variant]} ${className}`;
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 }, transition: { type: "spring" as const, stiffness: 400, damping: 22 } };

  if (external) {
    return (
      <motion.a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel} {...motionProps}>
        {children}
      </motion.a>
    );
  }
  return (
    <MotionLink href={href} className={cls} aria-label={ariaLabel} {...motionProps}>
      {children}
    </MotionLink>
  );
}
