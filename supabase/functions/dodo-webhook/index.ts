import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const PRODUCT_PLAN_MAP: Record<string, "starter" | "professional" | "enterprise"> = {
  pdt_0Nq6MQefP8pzSga1JkhsC: "starter",
  pdt_0Nq6MQO3ggRLcHXw0721p: "professional",
  pdt_0Nq6MQ3aTjKKeAJdaJEQ3: "enterprise",
};

const verifyWebhookSignature = async (
  rawBody: string,
  headers: Headers,
  secret: string,
): Promise<boolean> => {
  const webhookId = headers.get("webhook-id");
  const webhookTimestamp = headers.get("webhook-timestamp");
  const webhookSignature = headers.get("webhook-signature");

  if (!webhookId || !webhookTimestamp || !webhookSignature) {
    return false;
  }

  const secretBytes = secret.startsWith("whsec_")
    ? Uint8Array.from(atob(secret.slice(6)), (c) => c.charCodeAt(0))
    : new TextEncoder().encode(secret);

  const key = await crypto.subtle.importKey(
    "raw",
    secretBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );

  const signedContent = `${webhookId}.${webhookTimestamp}.${rawBody}`;
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(signedContent),
  );
  const expectedB64 = btoa(String.fromCharCode(...new Uint8Array(sigBuffer)));

  const signatures = webhookSignature
    .split(" ")
    .map((part) => (part.includes(",") ? part.split(",")[1] : part));

  return signatures.some((sig) => sig === expectedB64);
};

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const webhookSecret = Deno.env.get("DODO_WEBHOOK_SECRET");
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!webhookSecret || !supabaseUrl || !serviceRoleKey) {
      return new Response(
        JSON.stringify({ error: "Missing server configuration" }),
        { status: 500, headers: { "Content-Type": "application/json" } },
      );
    }

    const rawBody = await req.text();
    const isValid = await verifyWebhookSignature(
      rawBody,
      req.headers,
      webhookSecret,
    );

    if (!isValid) {
      return new Response(JSON.stringify({ error: "Invalid signature" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    const event = JSON.parse(rawBody);
    const eventType = String(event?.type || "");
    const data = event?.data || {};
    const customerEmail = String(data?.customer?.email || "").trim().toLowerCase();

    const isActivationEvent =
      eventType === "payment.succeeded" ||
      eventType === "subscription.active" ||
      eventType === "subscription.renewed";

    const isDeactivationEvent =
      eventType === "subscription.cancelled" ||
      eventType === "subscription.expired" ||
      eventType === "subscription.failed" ||
      eventType === "subscription.on_hold";

    if (!isActivationEvent && !isDeactivationEvent) {
      return new Response(JSON.stringify({ ok: true, ignored: eventType }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!customerEmail) {
      return new Response(
        JSON.stringify({ ok: false, error: "Missing customer email" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const { data: profile } = await supabase
      .from("profiles")
      .select("id")
      .ilike("email", customerEmail)
      .maybeSingle();

    if (!profile?.id) {
      return new Response(
        JSON.stringify({ ok: false, error: "User profile not found" }),
        { status: 404, headers: { "Content-Type": "application/json" } },
      );
    }

    if (isDeactivationEvent) {
      // Pause subscription while keeping the user's shops, QR links & feedback saved
      await supabase
        .from("businesses")
        .update({ subscription_active: false })
        .eq("user_id", profile.id);

      return new Response(
        JSON.stringify({ ok: true, deactivated: true, userId: profile.id }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }

    const productId = String(
      data?.product_id || data?.product_cart?.[0]?.product_id || "",
    );
    const plan = PRODUCT_PLAN_MAP[productId];

    if (!plan) {
      return new Response(
        JSON.stringify({ ok: false, error: "Unknown product ID" }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000);
    const startIso = startDate.toISOString();
    const endIso = endDate.toISOString();

    await supabase
      .from("businesses")
      .update({
        selected_plan: plan,
        plan_start_date: startIso,
        plan_end_date: endIso,
        subscription_active: true,
      })
      .eq("user_id", profile.id);

    await supabase.auth.admin.updateUserById(profile.id, {
      user_metadata: {
        selectedPlan: plan,
        planStartDate: startIso,
        planEndDate: endIso,
      },
    });

    return new Response(
      JSON.stringify({ ok: true, plan, userId: profile.id }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
