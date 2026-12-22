"use client";

import { m } from "motion/react";
import type { ComponentPropsWithoutRef } from "react";

type Props = Omit<ComponentPropsWithoutRef<typeof m.a>, "whileTap" | "transition">;

export function TapLink(props: Props) {
  return <m.a whileTap={{ scale: 0.985, opacity: 0.82 }} transition={{ duration: 0.1, ease: "easeOut" }} {...props} />;
}
