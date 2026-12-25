import { FormEvent, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  Settings,
  Shield,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import dashboardBg from "@/assets/bg.png";
import SEO from "@/components/SEO";

type Profile = Tables<"profiles">;
type Business = Tables<"businesses">;
type Feedback = Tables<"feedback">;

type ClientRow = {
  profile: Profile;
  business: Business | null;
  feedbackCount: number;
};

export default function Admin() {
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();

  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [changingCreds, setChangingCreds] = useState(false);
  const [adminEmail, setAdminEmail] = useState(user?.email ?? "");
  const [adminPassword, setAdminPassword] = useState("");
  const [savingStatusId, setSavingStatusId] = useState<string | null>(null);
  const [pendingDeleteClient, setPendingDeleteClient] = useState<ClientRow | null>(null);
  const [selectedFeedbackClient, setSelectedFeedbackClient] =
    useState<ClientRow | null>(null);
  const [activeTab, setActiveTab] = useState<
    "overview" | "clients" | "settings"
  >("overview");
  const [currentPage, setCurrentPage] = useState(1);
  const USERS_PER_PAGE = 5;

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/admin/login");
    }
  }, [authLoading, navigate, user]);

  useEffect(() => {
    setAdminEmail(user?.email ?? "");
  }, [user?.email]);

  useEffect(() => {
    if (!user) {
      return;
    }

    const checkAndLoad = async () => {
      setLoading(true);

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("is_admin")
        .eq("id", user.id)
        .maybeSingle();

      if (profileError || !profile?.is_admin) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      setIsAdmin(true);

      const [
        { data: allProfiles },
        { data: allBusinesses },
        { data: allFeedback },
      ] = await Promise.all([
        supabase.from("profiles").select("*"),
        supabase.from("businesses").select("*"),
        supabase
          .from("feedback")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(100),
      ]);

      setProfiles(allProfiles ?? []);
      setBusinesses(allBusinesses ?? []);
      setFeedbacks(allFeedback ?? []);
      setLoading(false);
    };

    void checkAndLoad();
  }, [user]);

  const businessByUserId = useMemo(() => {
    const map = new Map<string, Business>();
    businesses.forEach((item) => {
      map.set(item.user_id, item);
    });
    return map;
  }, [businesses]);

  const feedbackCountByBusinessId = useMemo(() => {
    const map = new Map<string, number>();
    feedbacks.forEach((item) => {
      const current = map.get(item.business_id) ?? 0;
      map.set(item.business_id, current + 1);
    });
    return map;
  }, [feedbacks]);

  const clients = useMemo<ClientRow[]>(() => {
    return profiles
      .filter((profile) => !profile.is_admin)
      .map((profile) => {
        const business = businessByUserId.get(profile.id) ?? null;
        const feedbackCount = business
          ? (feedbackCountByBusinessId.get(business.id) ?? 0)
          : 0;

        return {
          profile,
          business,
          feedbackCount,
        };
      });
  }, [businessByUserId, feedbackCountByBusinessId, profiles]);

  const totalClients = clients.length;
  const totalPages = Math.max(1, Math.ceil(totalClients / USERS_PER_PAGE));

  const paginatedClients = useMemo(() => {
    const start = (currentPage - 1) * USERS_PER_PAGE;
    return clients.slice(start, start + USERS_PER_PAGE);
  }, [clients, currentPage]);

  const activeClients = clients.filter(
    (client) => client.business?.subscription_active,
  ).length;
  const disabledClients = totalClients - activeClients;
  const feedbackTotal = feedbacks.length;
  const averageRating =
    feedbacks.length > 0
      ? feedbacks.reduce((sum, item) => sum + item.rating, 0) / feedbacks.length
      : 0;
  const pageTitle =
    activeTab === "overview"
      ? "Admin Dashboard"
      : activeTab === "clients"
        ? "Client Management"
        : "Admin Settings";
  const pageDescription =
    activeTab === "overview"
      ? "Monitor all client accounts, subscription status, and feedback trends."
      : activeTab === "clients"
        ? "Enable or disable client access and monitor account health."
        : "Update admin login credentials for this secure portal.";

  const deleteClientAccount = async (client: ClientRow) => {
    const targetUserId = client.profile.id;
    setSavingStatusId(targetUserId);

    const { data, error } = await supabase.functions.invoke("admin-delete-user", {
      body: { userId: targetUserId },
    });

    if (error || data?.error) {
      toast.error(data?.error || error?.message || "Failed to delete account.");
      setSavingStatusId(null);
      return;
    }

    const deletedBusinessId = client.business?.id;
    setProfiles((prev) => prev.filter((item) => item.id !== targetUserId));
    if (deletedBusinessId) {
      setBusinesses((prev) => prev.filter((item) => item.id !== deletedBusinessId));
      setFeedbacks((prev) =>
        prev.filter((item) => item.business_id !== deletedBusinessId),
      );
    }

    toast.success(`Permanently deleted ${client.profile.email} from Supabase.`);
    setSavingStatusId(null);
    setPendingDeleteClient(null);
  };

  const handleUpdateAdminCredentials = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedEmail = adminEmail.trim();
    if (!trimmedEmail) {
      toast.error("Admin username/email is required.");
      return;
    }

    const shouldUpdatePassword = adminPassword.trim().length > 0;
    if (shouldUpdatePassword && adminPassword.trim().length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }

    setChangingCreds(true);

    const updates: { email?: string; password?: string } = {
      email: trimmedEmail,
    };

    if (shouldUpdatePassword) {
      updates.password = adminPassword.trim();
    }

    const { error } = await supabase.auth.updateUser(updates);

    if (error) {
      toast.error(error.message);
      setChangingCreds(false);
      return;
    }

    setAdminPassword("");
    toast.success(
      shouldUpdatePassword
        ? "Admin username/password updated."
        : "Admin username updated.",
    );
    setChangingCreds(false);
  };

  if (authLoading || loading) {
    return (
      <div className="neo-dot-pattern flex min-h-screen items-center justify-center bg-[#ffe17c] font-body">
        <div className="rounded-2xl border-2 border-black bg-white px-6 py-4 font-bold text-black neo-shadow-sm">
          <div className="animate-pulse">Loading admin portal...</div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="neo-dot-pattern flex min-h-screen items-center justify-center bg-[#ffe17c] px-4 font-body">
        <Card className="w-full max-w-md rounded-2xl border-2 border-black bg-white text-center neo-shadow-xl">
          <CardContent className="space-y-4 py-10">
            <p className="font-bold text-destructive">
              Access denied. Super admin credentials required.
            </p>
            <Button
              className="neo-push-btn-sm bg-black font-bold text-white hover:bg-black"
              onClick={() => navigate("/admin/login")}
            >
              Go to Admin Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <SEO title="Admin Portal | TrueRepp" noindex />
      <div className="min-h-screen overflow-x-clip bg-[#f4f4f5] font-body text-black">
      <header className="sticky inset-x-0 top-0 z-30 border-b-2 border-black bg-[#ffe17c] px-3 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-black bg-black">
                <Shield className="h-5 w-5 text-[#ffe17c]" />
              </div>
              <p className="font-display text-xl font-extrabold tracking-tight text-black sm:text-2xl">
                TrueRepp Admin
              </p>
            </div>

            <div className="ml-auto flex w-full items-center gap-2 sm:w-auto sm:flex-row sm:items-center">
              <nav className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto rounded-xl border-2 border-black bg-white p-1 neo-shadow-sm sm:w-auto sm:flex-none">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`rounded-lg px-3 py-2 text-sm font-bold transition sm:px-3.5 ${
                    activeTab === "overview"
                      ? "bg-black text-[#ffe17c]"
                      : "text-black hover:bg-[#ffe17c]/40"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <LayoutDashboard className="h-4 w-4" />
                    <span className="hidden sm:inline">Overview</span>
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab("clients")}
                  className={`rounded-lg px-3 py-2 text-sm font-bold transition sm:px-3.5 ${
                    activeTab === "clients"
                      ? "bg-black text-[#ffe17c]"
                      : "text-black hover:bg-[#ffe17c]/40"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span className="hidden sm:inline">Clients</span>
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab("settings")}
                  className={`rounded-lg px-3 py-2 text-sm font-bold transition sm:px-3.5 ${
                    activeTab === "settings"
                      ? "bg-black text-[#ffe17c]"
                      : "text-black hover:bg-[#ffe17c]/40"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    <span className="hidden sm:inline">Settings</span>
                  </span>
                </button>
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="neo-push-btn-sm bg-white font-bold text-black hover:bg-white"
                onClick={() => navigate("/dashboard")}
              >
                <LayoutDashboard className="mr-2 h-4 w-4 text-black" />
                Client View
              </Button>

              <Button
                variant="outline"
                size="sm"
                className="neo-push-btn-sm bg-black font-bold text-white hover:bg-black hover:text-white"
                onClick={async () => {
                  await signOut();
                  navigate("/admin/login");
                }}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="px-3 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-7">
          <section className="relative overflow-hidden rounded-3xl border-2 border-slate-400/80 bg-gradient-to-br from-white/90 to-slate-50/80 px-4 py-5 shadow-sm backdrop-blur-md sm:px-8 sm:py-6">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-blue-700">
              True Repp
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-slate-950 sm:text-5xl">
              {pageTitle}
            </h1>
            <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
              {pageDescription}
            </p>
          </section>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="glass-card glass-card-hover border-2 border-slate-300/80">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" /> Total Clients
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{totalClients}</p>
              </CardContent>
            </Card>

            <Card className="glass-card glass-card-hover border-2 border-slate-300/80">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Shield className="h-4 w-4 text-emerald-600" /> Active
                  Accounts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{activeClients}</p>
              </CardContent>
            </Card>

            <Card className="glass-card glass-card-hover border-2 border-slate-300/80">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Lock className="h-4 w-4 text-amber-600" /> Disabled Accounts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{disabledClients}</p>
              </CardContent>
            </Card>

            <Card className="glass-card glass-card-hover border-2 border-slate-300/80">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-primary" /> Avg Rating
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  {feedbackTotal > 0 ? averageRating.toFixed(1) : "--"}
                </p>
              </CardContent>
            </Card>
          </div>

          {(activeTab === "overview" || activeTab === "clients") && (
            <Card className="glass-card glass-card-hover border-2 border-slate-300/80">
              <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" /> Client Accounts ({totalClients})
                </CardTitle>
                {totalPages > 1 && (
                  <span className="text-xs font-semibold text-slate-500">
                    Page {currentPage} of {totalPages}
                  </span>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {clients.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                      No client records found.
                    </p>
                  )}

                  {paginatedClients.map((client) => {
                    const business = client.business;
                    const enabled = Boolean(business?.subscription_active);
                    const isExpired = Boolean(
                      business?.plan_end_date &&
                        new Date(business.plan_end_date).getTime() <= Date.now(),
                    );
                    const isPlanActive = enabled && !isExpired;
                    const rawPlan = (business?.selected_plan || "starter").toLowerCase();
                    const planName =
                      rawPlan === "enterprise"
                        ? "Enterprise"
                        : rawPlan === "professional"
                          ? "Professional"
                          : "Starter";

                    const badgeClass = !isPlanActive
                      ? "border-2 border-zinc-400 bg-[#f4f4f5] text-zinc-700"
                      : rawPlan === "enterprise"
                        ? "border-2 border-black bg-[#171e19] text-[#ffe17c]"
                        : rawPlan === "professional"
                          ? "border-2 border-black bg-[#b7c6c2] text-black"
                          : "border-2 border-black bg-[#ffe17c] text-black";

                    return (
                      <div
                        key={client.profile.id}
                        onClick={() => setSelectedFeedbackClient(client)}
                        className="cursor-pointer rounded-xl border-2 border-black bg-white p-3.5 neo-shadow-sm flex flex-col gap-3 transition-colors hover:bg-[#ffe17c]/20 md:flex-row md:items-center md:justify-between"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-bold break-all text-black">
                              {client.profile.email}
                            </p>
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide ${badgeClass}`}
                            >
                              {!business || !enabled
                                ? "Inactive"
                                : isExpired
                                  ? `Expired (${planName})`
                                  : planName}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-black/70">
                            {business
                              ? business.name
                              : "Business not configured"}
                          </p>
                          <p className="text-xs font-medium text-black/60">
                            Feedback entries: {client.feedbackCount}{" "}
                            <span className="font-bold text-black underline ml-1">
                              Click card to view
                            </span>
                            {business?.plan_end_date && (
                              <span className="ml-2">
                                • Expires:{" "}
                                {new Date(business.plan_end_date).toLocaleDateString(
                                  "en-US",
                                  {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  },
                                )}
                              </span>
                            )}
                          </p>
                        </div>

                        <Button
                          variant="destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPendingDeleteClient(client);
                          }}
                          disabled={savingStatusId === client.profile.id}
                          className="shrink-0 gap-1.5 font-bold"
                        >
                          <Trash2 className="h-4 w-4" />
                          {savingStatusId === client.profile.id
                            ? "Deleting..."
                            : "Delete Account"}
                        </Button>
                      </div>
                    );
                  })}
                </div>

                {totalPages > 1 && (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 mt-5 border-t border-slate-200/80 text-sm text-slate-600">
                    <p className="text-xs sm:text-sm text-slate-600">
                      Showing{" "}
                      <span className="font-semibold text-slate-900">
                        {(currentPage - 1) * USERS_PER_PAGE + 1}
                      </span>
                      –
                      <span className="font-semibold text-slate-900">
                        {Math.min(currentPage * USERS_PER_PAGE, totalClients)}
                      </span>{" "}
                      of{" "}
                      <span className="font-semibold text-slate-900">{totalClients}</span>{" "}
                      users
                    </p>

                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="h-8 px-2.5 bg-white/80 border-slate-300 hover:bg-slate-100"
                      >
                        <ChevronLeft className="h-4 w-4 mr-1" /> Prev
                      </Button>

                      <div className="flex items-center gap-1 px-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`h-8 w-8 rounded-md text-xs font-semibold transition ${
                              currentPage === page
                                ? "bg-teal-600 text-white shadow-xs"
                                : "bg-white/80 text-slate-700 hover:bg-slate-100 border border-slate-200"
                            }`}
                          >
                            {page}
                          </button>
                        ))}
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="h-8 px-2.5 bg-white/80 border-slate-300 hover:bg-slate-100"
                      >
                        Next <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {(activeTab === "overview" || activeTab === "settings") && (
            <Card className="glass-card glass-card-hover border-2 border-slate-300/80">
              <CardHeader>
                <CardTitle>Admin Credentials</CardTitle>
              </CardHeader>
              <CardContent>
                <form
                  className="space-y-4"
                  onSubmit={handleUpdateAdminCredentials}
                >
                  <div className="space-y-2">
                    <Label htmlFor="admin-username">
                      Admin Username (Email)
                    </Label>
                    <Input
                      id="admin-username"
                      type="email"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="admin-new-password">New Password</Label>
                    <Input
                      id="admin-new-password"
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Leave blank to keep current password"
                    />
                  </div>

                  <Button type="submit" disabled={changingCreds}>
                    {changingCreds ? "Updating..." : "Update Admin Credentials"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>

      {/* Client Feedback Entries Dialog */}
      <Dialog
        open={Boolean(selectedFeedbackClient)}
        onOpenChange={(open) => {
          if (!open) setSelectedFeedbackClient(null);
        }}
      >
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto rounded-2xl border-2 border-black bg-white neo-shadow-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-display text-2xl font-extrabold text-black">
              <MessageSquare className="h-5 w-5 text-black" />
              {selectedFeedbackClient?.business?.name || "Client"} Feedback
            </DialogTitle>
            <DialogDescription className="text-xs font-bold text-black/65">
              {selectedFeedbackClient?.profile.email} •{" "}
              {selectedFeedbackClient?.feedbackCount || 0} total entries
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 space-y-3">
            {(() => {
              const bizId = selectedFeedbackClient?.business?.id;
              const clientFeedbacks = bizId
                ? feedbacks
                    .filter((f) => f.business_id === bizId)
                    .sort(
                      (a, b) =>
                        new Date(b.created_at).getTime() -
                        new Date(a.created_at).getTime(),
                    )
                : [];

              if (clientFeedbacks.length === 0) {
                return (
                  <div className="rounded-xl border-2 border-dashed border-zinc-300 bg-[#f4f4f5] p-6 text-center text-sm font-medium text-black/65">
                    No feedback entries yet for this account.
                  </div>
                );
              }

              return clientFeedbacks.map((fb) => (
                <div
                  key={fb.id}
                  className="rounded-xl border-2 border-black bg-[#f4f4f5] p-4"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= fb.rating
                              ? "fill-[#ffbc2e] text-black"
                              : "text-zinc-300"
                          }`}
                        />
                      ))}
                      <span className="ml-1.5 rounded-full border border-black bg-[#ffe17c] px-2 py-0.5 text-[11px] font-extrabold text-black">
                        {fb.rating}/5
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-black/55">
                      {new Date(fb.created_at).toLocaleString("en-US", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-black">
                    {fb.message || "No written message provided."}
                  </p>
                </div>
              ));
            })()}
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={Boolean(pendingDeleteClient)}
        onOpenChange={(open) => {
          if (!open && !savingStatusId) {
            setPendingDeleteClient(null);
          }
        }}
      >
        <AlertDialogContent className="rounded-2xl border-2 border-black bg-white neo-shadow-xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-xl font-extrabold text-black">
              Delete Client Account Permanently?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm font-medium text-black/75">
              This will permanently remove{" "}
              <span className="font-bold text-black">
                {pendingDeleteClient?.profile.email}
              </span>{" "}
              from Supabase Auth, along with their business, QR links, team
              members, and feedback. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              disabled={Boolean(savingStatusId)}
              className="rounded-xl border-2 border-black font-bold"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={!pendingDeleteClient || Boolean(savingStatusId)}
              onClick={(e) => {
                e.preventDefault();
                if (pendingDeleteClient) {
                  void deleteClientAccount(pendingDeleteClient);
                }
              }}
              className="rounded-xl border-2 border-black bg-red-600 font-bold text-white hover:bg-red-700"
            >
              {savingStatusId ? "Deleting..." : "Yes, Delete Permanently"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
