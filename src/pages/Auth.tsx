import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowLeft, Eye, EyeOff, Zap } from "lucide-react";
import { getDodoCheckoutUrl } from "@/config/dodoPayments";
import SEO from "@/components/SEO";

type PlanId = "starter" | "professional" | "enterprise";

const signupPlans: Array<{
  id: PlanId;
  name: string;
  price: string;
  description: string;
}> = [
  {
    id: "starter",
    name: "Starter",
    price: "$10/month",
    description: "1 shop, 1 QR code for 1 platform & private feedback shield.",
  },
  {
    id: "professional",
    name: "Professional",
    price: "$40/month",
    description: "Up to 10 shops & 10 QR management, analytics & admin seats.",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$90/month",
    description: "Up to 50 shops & seats, multi-platform routing & dedicated support.",
  },
];

const isPlanId = (value: string): value is PlanId =>
  signupPlans.some((plan) => plan.id === value);

const getPlanFromQuery = (value: string | null): PlanId | "" => {
  if (!value) {
    return "";
  }

  const normalized = value.toLowerCase();
  return isPlanId(normalized) ? normalized : "";
};

export default function Auth() {
  const [searchParams] = useSearchParams();
  const authMode = searchParams.get("mode");
  const selectedPlanFromQuery = useMemo(
    () => getPlanFromQuery(searchParams.get("plan")),
    [searchParams],
  );
  const [isLogin, setIsLogin] = useState(() => authMode !== "signup");
  const [selectedPlan, setSelectedPlan] = useState<PlanId | "">(
    selectedPlanFromQuery,
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user, loading: authLoading, signIn, signUp } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (authLoading || !user) return;

    const checkExistingSession = async () => {
      const { data: profile } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .maybeSingle();

      if (profile?.is_admin) {
        navigate("/admin", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    };

    void checkExistingSession();
  }, [authLoading, navigate, user]);

  useEffect(() => {
    if (authMode === "signup") {
      setIsLogin(false);
      return;
    }

    if (authMode === "signin") {
      setIsLogin(true);
    }
  }, [authMode]);

  useEffect(() => {
    if (selectedPlanFromQuery) {
      setSelectedPlan(selectedPlanFromQuery);
    }
  }, [selectedPlanFromQuery]);

  const validateSignupFields = () => {
    if (!selectedPlan) {
      toast.error("Please select a subscription plan before signing up.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!isLogin && !validateSignupFields()) {
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const trimmedEmail = email.trim();
        const { data, error } = await signIn(trimmedEmail, password);
        if (error) {
          toast.error(error.message);
        } else {
          // Check if the authenticated account is an administrator
          const loggedInUserId = data?.user?.id || (await supabase.auth.getUser()).data?.user?.id;
          if (loggedInUserId) {
            const { data: profile } = await supabase
              .from("profiles")
              .select("is_admin")
              .eq("id", loggedInUserId)
              .maybeSingle();

            if (profile?.is_admin) {
              toast.success("Welcome to TrueRepp Admin Portal");
              navigate("/admin");
              return;
            }
          }

          toast.success("Signed in successfully!");
          navigate("/dashboard");
        }
      } else {
        const signupData = {
          selectedPlan,
        };

        const { error } = await signUp(
          email.trim(),
          password,
          signupData,
        );

        if (error) {
          toast.error(error.message);
        } else {
          toast.success("Account created! Redirecting to secure Dodo checkout...");
          const checkoutUrl = getDodoCheckoutUrl(selectedPlan, email.trim());
          setTimeout(() => {
            window.location.href = checkoutUrl;
          }, 800);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title={isLogin ? "Sign In | TrueRepp" : "Create Account | TrueRepp"}
        noindex
      />
      <div className="neo-dot-pattern relative flex min-h-screen items-center justify-center bg-[#ffe17c] px-4 py-16 font-body text-black">
        <Link
          to="/"
          className="neo-push-btn-sm absolute left-4 top-5 inline-flex items-center gap-2 bg-white px-4 py-2 text-sm font-bold text-black sm:left-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <Card
          className={`w-full ${isLogin ? "max-w-md" : "max-w-2xl"} rounded-2xl border-2 border-black bg-white neo-shadow-xl`}
        >
          <CardHeader className="text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-black bg-black">
                <Zap className="h-5 w-5 fill-[#ffe17c] text-[#ffe17c]" />
              </div>
              <span className="font-display text-2xl font-extrabold tracking-tight text-black">
                TrueRepp
              </span>
            </div>
            <CardTitle className="font-display text-2xl font-extrabold text-black">
              {isLogin ? "Welcome back" : "Create your account"}
            </CardTitle>
            <CardDescription className="font-medium text-black/70">
              {isLogin
                ? "Sign in to manage your reviews"
                : "Start collecting customer feedback"}
            </CardDescription>
            <p className="mt-2 inline-block rounded-full border-2 border-black bg-[#b7c6c2] px-3 py-1 text-[11px] font-bold text-black">
              Create account → get QR code → collect feedback → grow faster
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-bold text-black">
                  User Name (Email)
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@business.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="rounded-xl border-2 border-black bg-white font-medium text-black focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="font-bold text-black">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="rounded-xl border-2 border-black bg-white pr-10 font-medium text-black focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 right-3 inline-flex items-center text-black/60 transition-colors hover:text-black"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-3">
                  <Label className="font-bold text-black">
                    Select Subscription Plan
                  </Label>
                  <div className="grid gap-3 md:grid-cols-3">
                    {signupPlans.map((plan) => {
                      const isSelected = selectedPlan === plan.id;

                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setSelectedPlan(plan.id)}
                          className={`rounded-xl border-2 border-black p-3.5 text-left transition ${
                            isSelected
                              ? "bg-[#ffe17c] neo-shadow-sm"
                              : "bg-white hover:bg-[#b7c6c2]/30"
                          }`}
                        >
                          <div className="font-display text-base font-extrabold text-black">
                            {plan.name}
                          </div>
                          <div className="text-xs font-bold text-black">
                            {plan.price}
                          </div>
                          <div className="mt-1 text-xs font-medium text-black/75">
                            {plan.description}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <Button
                type="submit"
                className="neo-push-btn w-full bg-black py-6 text-sm font-bold text-white hover:bg-black"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                    ? "Sign In"
                    : selectedPlan
                      ? `Create Account & Proceed to Payment (${signupPlans.find((p) => p.id === selectedPlan)?.price || "$10/month"})`
                      : "Select Plan & Sign Up"}
              </Button>

              {!isLogin && selectedPlan && (
                <div className="pt-1 text-center">
                  <a
                    href={getDodoCheckoutUrl(selectedPlan, email)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-black underline hover:opacity-70"
                  >
                    ⚡ Direct Test Checkout without password ➔
                  </a>
                  <p className="mt-1 text-[11px] font-medium text-black/60">
                    🔒 Secure checkout powered by Dodo Payments
                  </p>
                </div>
              )}
            </form>
            <div className="mt-5 text-center text-sm font-medium text-black/75">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                }}
                className="font-bold text-black underline hover:opacity-70"
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
