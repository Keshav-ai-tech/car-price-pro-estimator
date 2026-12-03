import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

const SUPABASE_URL =
  import.meta.env?.VITE_SUPABASE_URL || "https://ghgbydqnjxzfjkfgbuon.supabase.co";
const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdoZ2J5ZHFuanh6ZmprZmdidW9uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcwODgxMDYsImV4cCI6MjA4MjY2NDEwNn0.Q3g3myvw5528C11Y6Q-oZRML6j42kxKJNukZ9FmbDAc";

const SESSION_ID_KEY = "cp_session_id";

function getOrCreateSessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_ID_KEY);
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem(SESSION_ID_KEY, id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export const SESSION_ID = getOrCreateSessionId();

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  global: {
    headers: {
      "x-session-id": SESSION_ID,
    },
  },
});
