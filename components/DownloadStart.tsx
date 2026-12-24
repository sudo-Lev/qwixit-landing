"use client";

import { useEffect, useRef } from "react";
import { isHandheld } from "@/lib/device";

export function DownloadStart({ href }: { href: string }) {
  const started = useRef(false);

  useEffect(() => {
    if (started.current || isHandheld()) return;
    started.current = true;
    const link = document.createElement("a");
    link.href = href;
    link.download = "";
    document.body.append(link);
    link.click();
    link.remove();
  }, [href]);

  return null;
}
