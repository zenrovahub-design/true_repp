/**
 * Dodo Payments Configuration & Helpers
 */

const DEFAULT_LIVE_LINKS: Record<string, string> = {
  starter: "https://checkout.dodopayments.com/buy/pdt_0Nq6MQefP8pzSga1JkhsC",
  professional: "https://checkout.dodopayments.com/buy/pdt_0Nq6MQO3ggRLcHXw0721p",
  enterprise: "https://checkout.dodopayments.com/buy/pdt_0Nq6MQ3aTjKKeAJdaJEQ3",
};

export const DODO_PAYMENT_LINKS: Record<string, string> = {
  starter: import.meta.env.VITE_DODO_STARTER_URL || DEFAULT_LIVE_LINKS.starter,
  professional: import.meta.env.VITE_DODO_PROFESSIONAL_URL || DEFAULT_LIVE_LINKS.professional,
  enterprise: import.meta.env.VITE_DODO_ENTERPRISE_URL || DEFAULT_LIVE_LINKS.enterprise,
};

/**
 * Returns dynamic Dodo checkout URL with current domain redirect to /payment/success
 */
export const getDodoCheckoutUrl = (
  planId: string = "starter",
  customerEmail?: string
): string => {
  const normalizedPlan = (planId || "starter").toLowerCase();
  const baseCheckoutUrl =
    DODO_PAYMENT_LINKS[normalizedPlan] ||
    DEFAULT_LIVE_LINKS[normalizedPlan] ||
    DEFAULT_LIVE_LINKS.starter;

  try {
    const url = new URL(baseCheckoutUrl);
    url.searchParams.set("quantity", "1");

    // Dynamic redirect URL based on current domain (localhost, vercel, or custom domain)
    const origin =
      typeof window !== "undefined" && window.location.origin
        ? window.location.origin
        : "https://truerepp.com";

    const returnUrl = `${origin}/payment/success?plan=${normalizedPlan}`;
    url.searchParams.set("redirect_url", returnUrl);

    if (customerEmail) {
      url.searchParams.set("email", customerEmail);
    }

    return url.toString();
  } catch (err) {
    console.error("Error formatting Dodo checkout URL:", err);
    return baseCheckoutUrl || DEFAULT_LIVE_LINKS.starter;
  }
};

