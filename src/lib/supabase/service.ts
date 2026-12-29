import "server-only";
import { createClient as createJsClient } from "@supabase/supabase-js";
import { SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL } from "./config";

// Full-access service-role client. NEVER expose to the browser.
// Use only in server actions / route handlers, after checking permissions.
export function createServiceClient() {
  return createJsClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
