import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  Copy,
  HelpCircle,
  LayoutDashboard,
  MessageSquare,
  QrCode,
  Settings,
  Shield,
  Smartphone,
  Star,
  User,
  Users,
  Zap,
} from "lucide-react";
import SEO from "@/components/SEO";

const quickStartSteps = [
  {
    step: "01",
    title: "Add Your Google Review Link",
    desc: "Go to Settings in your dashboard and paste your Google Business Profile review link. This tells TrueRepp where to send happy 4 & 5-star customers.",
    actionLabel: "Open Settings",
    actionTo: "/dashboard/configuration",
    bg: "bg-[#ffe17c]",
  },
  {
    step: "02",
    title: "Download Your QR Code or Copy Link",
    desc: "Click Show QR on your Dashboard to download a print-ready QR code, or click Copy Link in the top navbar to share via SMS, WhatsApp, or email.",
    actionLabel: "Go to Dashboard",
    actionTo: "/dashboard",
    bg: "bg-[#b7c6c2]",
  },
  {
    step: "03",
    title: "Place Where Customers See It",
    desc: "Put your QR code at checkout counters, dining tables, styling mirrors, reception desks, or digital invoices. Customers scan in 1 second — no app required.",
    actionLabel: "See Best Spots",
    actionTo: "#placement-guide",
    bg: "bg-white",
  },
];

const dashboardSections = [
  {
    icon: LayoutDashboard,
    name: "Dashboard",
    summary: "Your daily command center.",
    details: [
      "View Total Reviews, This Month's count, Average Rating, and Monthly Trend.",
      "Track progress toward your Monthly Goal bar.",
      "Use Business Info -> Show QR to download your QR code anytime.",
      "Read Latest Feedback to see private 1–3★ complaints and customer contact details.",
    ],
  },
  {
    icon: BarChart3,
    name: "Analytics",
    summary: "Deep dive into rating trends.",
    details: [
      "Monitor how your star ratings evolve week by week.",
      "Spot service dips early before they affect your public Google score.",
      "Compare positive vs. intercepted feedback volume.",
    ],
  },
  {
    icon: Settings,
    name: "Settings",
    summary: "Configure links, routing & team.",
    details: [
      "Update your business name and paste/verify your Google Review URL.",
      "Add or manage Team Members so individual staff/servers have their own tracked links.",
      "Manage your subscription plan and review platform connections.",
    ],
  },
  {
    icon: User,
    name: "Profile",
    summary: "Manage your personal account.",
    details: [
      "Update your first and last name shown in the dashboard.",
      "Review your account email and sign-in details.",
    ],
  },
];

const placementSpots = [
  {
    industry: "Restaurants & Cafes",
    spots: "Table tents, check/bill folders, menu back covers, takeaway bags.",
  },
  {
    industry: "Salons, Barbers & Spas",
    spots: "At the styling mirror, reception desk, or on after-care cards.",
  },
  {
    industry: "Clinics & Dental Offices",
    spots: "Front reception counter, checkout desk, appointment reminder SMS.",
  },
  {
    industry: "Home Services & Trades",
    spots: "Digital completion invoices, technician leave-behind cards, WhatsApp follow-ups.",
  },
  {
    industry: "Auto Garages & Detailing",
    spots: "Key pickup desk, paper floor mats, invoice footers.",
  },
  {
    industry: "Retail & Boutiques",
    spots: "POS checkout counter, printed receipts, shopping bag stickers.",
  },
];

const userFaqs = [
  {
    q: "Where do I find my Google Review link?",
    a: "Search your business name on Google while logged into your Google Business Profile, click 'Ask for reviews' (or 'Get more reviews'), and copy that short URL (e.g., https://g.page/r/.../review). Paste it into Dashboard → Settings.",
  },
  {
    q: "What happens when a customer scans my QR code?",
    a: "A fast mobile page opens asking them to rate their experience from 1 to 5 stars. If they tap 4 or 5 stars, they are guided straight to your Google review page. If they tap 1, 2, or 3 stars, they see a private feedback form instead.",
  },
  {
    q: "Where do private 1–3★ complaints go?",
    a: "They appear immediately in the 'Latest Feedback' section on your Dashboard (never on Google). If the customer left their name, phone, or email, you can reach out directly to resolve the issue.",
  },
  {
    q: "Do my customers need to download an app?",
    a: "No! Any iPhone or Android camera opens the TrueRepp page directly in their phone browser in under a second.",
  },
  {
    q: "How do I use the 'Copy Link' button in the top navbar?",
    a: "Clicking 'Copy Link' copies your unique review page URL to your clipboard so you can paste it into text messages, emails, WhatsApp chats, or social bios.",
  },
];

export default function HowToUse() {
  return (
    <>
      <SEO
        title="How to Use TrueRepp – Complete User Guide"
        description="Step-by-step documentation on setting up your TrueRepp QR code, smart Google review routing, and private feedback recovery."
        noindex
      />

      <div className="min-h-screen bg-[#f4f4f5] font-body text-black">
        {/* Sticky Neo-Brutalist Header */}
        <header className="sticky top-0 z-30 border-b-2 border-black bg-[#ffe17c]">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link to="/dashboard" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#ffe17c] bg-black ring-2 ring-black">
                <BookOpen className="h-4.5 w-4.5 text-[#ffe17c]" />
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight text-black">
                TrueRepp User Guide
              </span>
            </Link>

            <div className="flex items-center gap-2.5">
              <Link
                to="/dashboard"
                className="neo-push-btn-sm inline-flex items-center gap-2 bg-white px-4 py-2 text-xs font-bold text-black sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Banner */}
        <section className="neo-dot-pattern border-b-2 border-black bg-[#ffe17c] py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-black neo-shadow-sm">
              <Zap className="h-3.5 w-3.5 fill-black" />
              Complete Documentation
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-black sm:text-5xl">
              How to Use TrueRepp
            </h1>
            <p className="mt-3 max-w-2xl text-base font-medium text-black/85 sm:text-lg">
              Everything you need to set up your QR code, collect more 5-star
              Google reviews, and catch unhappy feedback privately — even if
              it&apos;s your very first day.
            </p>
          </div>
        </section>

        <main className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
          {/* Section 1: 3-Step Quick Start */}
          <section>
            <div className="mb-6">
              <span className="inline-block rounded-full border-2 border-black bg-[#b7c6c2] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-black">
                Part 1 • Quick Start
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-black">
                Get up and running in 3 simple steps
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {quickStartSteps.map((item) => (
                <div
                  key={item.step}
                  className={`flex flex-col justify-between rounded-2xl border-2 border-black p-6 neo-shadow-sm ${item.bg}`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black bg-black font-display text-base font-extrabold text-[#ffe17c]">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-black">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-black/80">
                      {item.desc}
                    </p>
                  </div>

                  {item.actionTo.startsWith("#") ? (
                    <a
                      href={item.actionTo}
                      className="neo-push-btn-sm mt-6 inline-flex items-center justify-center gap-2 bg-white px-4 py-2.5 text-xs font-bold text-black"
                    >
                      {item.actionLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      to={item.actionTo}
                      className="neo-push-btn-sm mt-6 inline-flex items-center justify-center gap-2 bg-black px-4 py-2.5 text-xs font-bold text-white"
                    >
                      {item.actionLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: How Smart Review Routing Works */}
          <section className="rounded-3xl border-2 border-black bg-[#171e19] p-6 text-white neo-shadow-lg sm:p-8">
            <span className="inline-block rounded-full border-2 border-[#ffe17c] bg-[#272727] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#ffe17c]">
              Part 2 • The Core Flow
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white">
              What happens when a customer scans your QR code?
            </h2>
            <p className="mt-2 max-w-2xl text-sm font-medium text-[#b7c6c2] sm:text-base">
              TrueRepp automatically splits happy visitors from unhappy ones so
              your public Google profile only grows stronger.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border-2 border-black bg-[#ffe17c] p-6 text-black">
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-black text-black"
                      />
                    ))}
                  </div>
                  <span className="rounded-full border-2 border-black bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase">
                    4 or 5 Stars
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold">
                  Routed Straight to Google
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-black/85">
                  Happy customers are sent in 1 tap directly to your Google
                  Business Profile review box. They can post a verified 5-star
                  rating in under 15 seconds.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-black bg-[#b7c6c2] p-6 text-black">
                <div className="mb-3 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-black" />
                  <span className="rounded-full border-2 border-black bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase">
                    1, 2, or 3 Stars
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold">
                  Intercepted Privately
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-black/85">
                  Unhappy customers see a friendly private feedback form instead
                  of Google. Their message &amp; contact details land in your
                  Dashboard so you can fix the issue personally.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Dashboard Tour */}
          <section>
            <div className="mb-6">
              <span className="inline-block rounded-full border-2 border-black bg-[#ffe17c] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-black">
                Part 3 • Dashboard Tour
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-black">
                Every tab &amp; button explained
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {dashboardSections.map((sec) => {
                const Icon = sec.icon;
                return (
                  <div
                    key={sec.name}
                    className="rounded-2xl border-2 border-black bg-white p-6 neo-shadow-sm"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-black bg-[#ffe17c]">
                        <Icon className="h-5 w-5 text-black" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-extrabold text-black">
                          {sec.name}
                        </h3>
                        <p className="text-xs font-bold text-black/60">
                          {sec.summary}
                        </p>
                      </div>
                    </div>
                    <ul className="space-y-2.5">
                      {sec.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2.5 text-sm font-medium text-black/85"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-black bg-[#b7c6c2]">
                            <Check className="h-3 w-3 stroke-[3] text-black" />
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Top Navbar Quick Buttons Guide */}
            <div className="mt-6 grid gap-4 rounded-2xl border-2 border-black bg-white p-6 neo-shadow-sm sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-[#ffe17c]">
                  <Copy className="h-4 w-4 text-black" />
                </div>
                <div>
                  <p className="font-display text-base font-extrabold text-black">
                    Copy Link
                  </p>
                  <p className="text-xs font-medium text-black/75">
                    Copies your review URL to send via WhatsApp, SMS, or email.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-[#b7c6c2]">
                  <QrCode className="h-4 w-4 text-black" />
                </div>
                <div>
                  <p className="font-display text-base font-extrabold text-black">
                    Show QR
                  </p>
                  <p className="text-xs font-medium text-black/75">
                    Opens &amp; downloads your high-resolution QR stand graphic.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-black text-[#ffe17c]">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-base font-extrabold text-black">
                    Team Members
                  </p>
                  <p className="text-xs font-medium text-black/75">
                    Create staff-specific review links inside Settings.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: QR Placement Guide */}
          <section id="placement-guide">
            <div className="mb-6">
              <span className="inline-block rounded-full border-2 border-black bg-[#b7c6c2] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-black">
                Part 4 • Best Practices
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-black">
                Where to place your QR code for maximum scans
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {placementSpots.map((item) => (
                <div
                  key={item.industry}
                  className="rounded-2xl border-2 border-black bg-white p-5 neo-shadow-sm"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#ffe17c] px-3 py-0.5 text-xs font-bold text-black">
                    <Smartphone className="h-3.5 w-3.5" />
                    {item.industry}
                  </span>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-black/80">
                    {item.spots}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Common Questions */}
          <section>
            <div className="mb-6">
              <span className="inline-block rounded-full border-2 border-black bg-[#ffe17c] px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-black">
                Part 5 • FAQ
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-black">
                Common questions from new users
              </h2>
            </div>

            <div className="space-y-3">
              {userFaqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-xl border-2 border-black bg-white p-5 neo-shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-extrabold text-black">
                    <span className="flex items-center gap-2.5">
                      <HelpCircle className="h-5 w-5 shrink-0 text-black" />
                      {faq.q}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-[#ffe17c] text-xs font-bold transition-transform group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-3 pl-7 text-sm font-medium leading-relaxed text-black/75">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="rounded-3xl border-2 border-black bg-[#ffe17c] p-8 text-center neo-shadow-lg">
            <MessageSquare className="mx-auto mb-3 h-8 w-8 text-black" />
            <h2 className="font-display text-2xl font-extrabold text-black sm:text-3xl">
              Ready to collect your next 5-star review?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm font-medium text-black/80">
              Head back to your Dashboard to grab your QR code or update your
              Google review link.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/dashboard"
                className="neo-push-btn bg-black px-6 py-3 text-sm font-bold text-white"
              >
                Open Dashboard
              </Link>
              <Link
                to="/dashboard/configuration"
                className="neo-push-btn-sm bg-white px-6 py-3 text-sm font-bold text-black"
              >
                Go to Settings
              </Link>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
