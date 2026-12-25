import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Zap,
  Home,
  Check,
} from "lucide-react";
import SEO from "@/components/SEO";
import { supabase } from "@/integrations/supabase/client";

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const planParam = searchParams.get("plan") || "starter";
  const [planName, setPlanName] = useState("Starter Plan");
  const [price, setPrice] = useState("$10");

  useEffect(() => {
    const p = planParam.toLowerCase();
    if (p === "professional") {
      setPlanName("Professional Plan");
      setPrice("$50");
    } else if (p === "enterprise") {
      setPlanName("Enterprise Plan");
      setPrice("$90");
    } else {
      setPlanName("Starter Plan");
      setPrice("$10");
    }

    const normalizedPlan =
      p === "professional" || p === "enterprise" ? p : "starter";
    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000);
    const startIso = startDate.toISOString();
    const endIso = endDate.toISOString();

    const syncPlanToDatabase = async () => {
      await supabase.auth.updateUser({
        data: {
          selectedPlan: normalizedPlan,
          planStartDate: startIso,
          planEndDate: endIso,
        },
      });

      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      if (currentUser?.id) {
        await supabase
          .from("businesses")
          .update({
            selected_plan: normalizedPlan,
            plan_start_date: startIso,
            plan_end_date: endIso,
            subscription_active: true,
          })
          .eq("user_id", currentUser.id);
      }
    };

    void syncPlanToDatabase();
  }, [planParam]);

  return (
    <>
      <SEO title="Payment Successful | TrueRepp" noindex />
      <div className="neo-dot-pattern relative flex min-h-screen items-center justify-center bg-[#ffe17c] px-4 py-12 font-body text-black">
        <div className="w-full max-w-lg">
          {/* Success Card */}
          <div className="overflow-hidden rounded-3xl border-2 border-black bg-white p-6 neo-shadow-xl sm:p-8">
            {/* Top Status Header */}
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-black bg-[#b7c6c2] text-black neo-shadow-sm">
                <CheckCircle2 className="h-9 w-9 text-black" />
              </div>

              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#ffe17c] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-black">
                <Sparkles className="h-3 w-3 text-black" />
                Payment Confirmed
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
                Welcome to TrueRepp!
              </h1>
              <p className="mt-2 text-xs font-medium leading-relaxed text-black/75 sm:text-sm">
                Your subscription was completed successfully. Your account is ready to start collecting 5-star Google reviews.
              </p>
            </div>

            {/* Subscription Summary Box */}
            <div className="mt-6 rounded-2xl border-2 border-black bg-[#b7c6c2]/35 p-4 sm:p-5">
              <div className="flex items-center justify-between border-b-2 border-black/15 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black bg-[#ffe17c] text-black">
                    <Zap className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-black/60">Selected Tier</p>
                    <p className="font-display text-base font-extrabold text-black">{planName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-display text-xl font-extrabold text-black">{price}</span>
                  <span className="block text-[11px] font-bold text-black/60">/ month</span>
                </div>
              </div>

              <div className="space-y-2 pt-3 text-xs font-medium text-black/80">
                <div className="flex items-center justify-between">
                  <span>Billing Status</span>
                  <span className="flex items-center gap-1.5 font-bold text-black">
                    <span className="h-2 w-2 rounded-full border border-black bg-[#28c840]" />
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Next Renewal</span>
                  <span className="font-bold text-black">30 days from today</span>
                </div>
              </div>
            </div>

            {/* Quick Perks Checklist */}
            <div className="mt-5 space-y-2.5 px-1 text-xs font-bold text-black">
              <div className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-black bg-[#ffe17c]">
                  <Check className="h-3 w-3 stroke-[3] text-black" />
                </span>
                <span>Smart QR codes ready to customize &amp; print</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-black bg-[#ffe17c]">
                  <Check className="h-3 w-3 stroke-[3] text-black" />
                </span>
                <span>Google review auto-routing &amp; private complaint filter enabled</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-black bg-[#ffe17c]">
                  <Check className="h-3 w-3 stroke-[3] text-black" />
                </span>
                <span>Full dashboard &amp; review analytics unlocked</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">
              <Link to="/dashboard" className="block w-full">
                <Button
                  size="lg"
                  className="neo-push-btn w-full bg-black py-6 text-sm font-bold text-white hover:bg-black"
                >
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>

              <Link to="/" className="block w-full text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs font-bold text-black/70 hover:bg-transparent hover:text-black"
                >
                  <Home className="mr-1.5 h-3.5 w-3.5" />
                  Return to Homepage
                </Button>
              </Link>
            </div>
          </div>

          {/* Security Reassurance Footer */}
          <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-bold text-black/75">
            <ShieldCheck className="h-4 w-4 text-black" />
            <span>Payment verified securely via Dodo Payments</span>
          </div>
        </div>
      </div>
    </>
  );
}
