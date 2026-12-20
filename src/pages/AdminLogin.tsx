import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import SEO from "@/components/SEO";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authLoading || !user) {
      return;
    }

    const checkAdmin = async () => {
      const { data } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .maybeSingle();

      if (data?.is_admin) {
        navigate("/admin", { replace: true });
      }
    };

    void checkAdmin();
  }, [authLoading, navigate, user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      const sessionUser = data.user;
      if (!sessionUser) {
        toast.error("Could not establish admin session.");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", sessionUser.id)
        .maybeSingle();

      if (profileError || !profile?.is_admin) {
        await supabase.auth.signOut();
        toast.error("Access denied. Admin credentials required.");
        return;
      }

      toast.success("Super admin login successful.");
      navigate("/admin", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Admin Login | TrueRepp" noindex />
      <div className="neo-dot-pattern relative flex min-h-screen items-center justify-center bg-[#ffe17c] px-4 py-16 font-body text-black">
        <Link
          to="/"
          className="neo-push-btn-sm absolute left-4 top-5 inline-flex items-center gap-2 bg-white px-4 py-2 text-sm font-bold text-black sm:left-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <Card className="w-full max-w-md rounded-2xl border-2 border-black bg-white neo-shadow-xl">
          <CardHeader className="text-center">
            <div className="mb-3 inline-flex items-center justify-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-black bg-[#171e19]">
                <ShieldCheck className="h-5 w-5 text-[#ffe17c]" />
              </div>
              <span className="font-display text-2xl font-extrabold tracking-tight text-black">
                Super Admin
              </span>
            </div>
            <CardTitle className="font-display text-2xl font-extrabold text-black">
              Admin Portal Login
            </CardTitle>
            <CardDescription className="font-medium text-black/70">
              Use dedicated admin credentials to manage client accounts and
              reports.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="admin-email" className="font-bold text-black">
                  Admin Username (Email)
                </Label>
                <Input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@company.com"
                  required
                  className="rounded-xl border-2 border-black bg-white font-medium text-black focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-password" className="font-bold text-black">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="********"
                    required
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
              <Button
                type="submit"
                disabled={loading}
                className="neo-push-btn w-full bg-black py-6 text-sm font-bold text-white hover:bg-black"
              >
                {loading ? "Signing in..." : "Sign In to Admin"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
