/** The envelope every Tempo API response comes in. */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  meta?: { page: number; limit: number; total: number; totalPage: number };
  requestId?: string;
}

/** What a server action hands back to a component. Actions never throw. */
export type ActionResult<T = undefined> = { success: true; message: string; data: T } | { success: false; message: string; data?: undefined };
