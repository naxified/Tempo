import { ApiError } from "@/lib/httpClient";
import type { ActionResult } from "@/types/api.types";

/** Runs an API call for a server action and turns any failure into a message the page can show. */
export async function attempt<T>(run: () => Promise<T>, message: string): Promise<ActionResult<T>> {
  try {
    return { success: true, message, data: await run() };
  } catch (err) {
    if (err instanceof ApiError) return { success: false, message: err.message };
    return { success: false, message: "Something went wrong. Please try again." };
  }
}
