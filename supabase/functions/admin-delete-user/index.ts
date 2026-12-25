import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !serviceRoleKey) {
      return new Response(
        JSON.stringify({ error: "Missing Supabase server configuration" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();

    if (!token) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: missing access token" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

    // 1. Verify caller identity
    const {
      data: { user: caller },
      error: authError,
    } = await supabaseAdmin.auth.getUser(token);

    if (authError || !caller) {
      return new Response(
        JSON.stringify({ error: "Unauthorized: invalid token" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // 2. Verify caller is an admin
    const { data: callerProfile } = await supabaseAdmin
      .from("profiles")
      .select("is_admin")
      .eq("id", caller.id)
      .maybeSingle();

    if (!callerProfile?.is_admin) {
      return new Response(
        JSON.stringify({ error: "Forbidden: admin privileges required" }),
        { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const body = await req.json();
    const targetUserId = String(body?.userId || "").trim();

    if (!targetUserId) {
      return new Response(
        JSON.stringify({ error: "userId is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    if (targetUserId === caller.id) {
      return new Response(
        JSON.stringify({ error: "Cannot delete your own admin account" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const { data: targetProfile } = await supabaseAdmin
      .from("profiles")
      .select("is_admin")
      .eq("id", targetUserId)
      .maybeSingle();

    if (targetProfile?.is_admin) {
      return new Response(
        JSON.stringify({ error: "Cannot delete another admin account" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    // 3. Delete child records for user's businesses
    const { data: userBusinesses } = await supabaseAdmin
      .from("businesses")
      .select("id")
      .eq("user_id", targetUserId);

    const businessIds = (userBusinesses || []).map((b) => b.id);

    if (businessIds.length > 0) {
      await supabaseAdmin.from("feedback").delete().in("business_id", businessIds);
      await supabaseAdmin.from("review_links").delete().in("business_id", businessIds);
      await supabaseAdmin.from("team_members").delete().in("business_id", businessIds);
      await supabaseAdmin.from("businesses").delete().in("id", businessIds);
    }

    await supabaseAdmin.from("profiles").delete().eq("id", targetUserId);

    // 4. Permanently delete user from Supabase Auth (auth.users)
    const { error: deleteAuthError } =
      await supabaseAdmin.auth.admin.deleteUser(targetUserId);

    if (deleteAuthError) {
      return new Response(
        JSON.stringify({ error: deleteAuthError.message }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    return new Response(
      JSON.stringify({ ok: true, deletedUserId: targetUserId }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: String(err) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  }
});
