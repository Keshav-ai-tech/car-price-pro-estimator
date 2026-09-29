import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-session-id, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Only these columns may be updated through this endpoint.
const ALLOWED_FIELDS = new Set([
  "car_make", "car_model", "car_trim", "car_variant", "manufacture_year",
  "fuel_type", "transmission", "body_type", "kilometers_driven",
  "owner_number", "vehicle_condition", "usage_type", "purchase_price",
  "accident_history", "service_records", "mechanical_issues", "paint_work",
  "dents", "additional_notes", "registration_state", "registration_city",
  "registration_number", "challan_pending", "insurance_type",
  "estimated_value", "value_range_min", "value_range_max", "depreciation",
  "depreciation_percentage", "confidence_score", "market_demand",
]);

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  let payload: { id?: unknown; session_id?: unknown; data?: unknown };
  try {
    payload = await req.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const { id, session_id, data } = payload ?? {};

  // The session_id is a per-browser UUID generated at insert time; it acts as
  // the ownership token for the row. Both must be valid UUIDs.
  if (typeof id !== "string" || !UUID_RE.test(id)) {
    return json({ error: "Invalid id" }, 400);
  }
  if (typeof session_id !== "string" || !UUID_RE.test(session_id)) {
    return json({ error: "Invalid session_id" }, 400);
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return json({ error: "Invalid data" }, 400);
  }

  // Whitelist update fields; reject anything else.
  const update: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
    // Ownership token / id are never updatable; silently ignore them.
    if (key === "session_id" || key === "id") continue;
    if (!ALLOWED_FIELDS.has(key)) {
      return json({ error: `Field not allowed: ${key}` }, 400);
    }
    update[key] = value;
  }
  if (Object.keys(update).length === 0) {
    return json({ error: "Nothing to update" }, 400);
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const { data: rows, error } = await supabase
    .from("car_valuations")
    .update(update)
    .eq("id", id)
    .eq("session_id", session_id)
    .select("id");

  if (error) {
    console.error("valuation-update error:", error.message);
    return json({ error: "Update failed" }, 500);
  }

  return json({ updated: rows?.length ?? 0 });
});
