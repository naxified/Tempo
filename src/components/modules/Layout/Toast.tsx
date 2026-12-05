"use client";

import { Icon } from "@/components/shared/Icon";
import { useStore } from "./StoreProvider";

/** A short note at the bottom of the screen, like "Black removed". */
export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="toast" role="status" key={`t${toast.key}`}>
      <Icon name="check" small />
      <span>{toast.msg}</span>
    </div>
  );
}
