import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  CheckCircle,
  BarChart3,
  MessageCircle,
  TrendingUp,
  Zap,
  Shield,
  Smartphone,
  Check,
  Menu,
  X,
  Utensils,
  Scissors,
  Stethoscope,
  Car,
  Wrench,
  Store,
  ArrowRight,
  Play,
  QrCode,
  AlertTriangle,
} from "lucide-react";
import { getDodoCheckoutUrl } from "@/config/dodoPayments";
import SEO from "@/components/SEO";

const marqueeItems = [
  "BISTRO 24",
  "APEX DENTAL",
  "LUMINA SALON",
  "METRO AUTO",
  "VANCE HVAC",
  "URBAN BOUTIQUE",
  "PRIME CLINIC",
  "HARBOR CAFE",
];

const problemPoints = [
  "Unhappy customers vent 1-star reviews publicly on Google before you even know.",
  "Happy customers walk out and forget to leave a review, leaving your profile stagnant.",
  "Manual follow-up emails and SMS blasts get ignored with under 2% response rate.",
  "A single public complaint drops your local search rank and costs thousands in lost walk-ins.",
];

const solutionPoints = [
  "4 & 5-star ratings are routed in 1 tap straight to your official Google Online Profile.",
  "1 to 3-star feedback is intercepted privately with customer contact details.",
  "Managers get instant alerts to resolve issues and win customers back before they post.",
  "Steady weekly 5-star velocity pushes your business to the #1 local Google 3-Pack.",
];

const features = [
  {
    icon: Zap,
    title: "Smart Review Routing",
    desc: "Automatically route 4 & 5-star ratings to your public Google Reviews, while intercepting lower ratings privately.",
  },
  {
    icon: Shield,
    title: "Complaint Interception",
    desc: "Unhappy customers submit private feedback with their contact details so you can resolve issues before they hit Google.",
  },
  {
    icon: Smartphone,
    title: "Instant QR & NFC Tap",
    desc: "Customers scan with their phone camera on table stands, counters, mirrors, or invoices. Zero app downloads needed.",
  },
  {
    icon: TrendingUp,
    title: "Google Profile Surge",
    desc: "A consistent stream of verified 5-star Google reviews rapidly elevates your Google Online Profile in local search.",
  },
  {
    icon: BarChart3,
    title: "Live Owner Dashboard",
    desc: "Monitor incoming Google reviews, sentiment trends, and private customer feedback tickets in one clean workspace.",
  },
  {
    icon: MessageCircle,
    title: "Fast Customer Recovery",
    desc: "Direct contact info provided by unhappy customers allows managers to reach out and resolve issues within minutes.",
  },
];

const howItWorksSteps = [
  {
    step: "01",
    title: "Scan or Tap in 1 Second",
    desc: "Place your TrueRepp QR stand on tables, reception desks, styling mirrors, or digital invoices. No app required.",
    borderColor: "border-[#b7c6c2]",
    badgeBg: "bg-[#b7c6c2] text-black",
  },
  {
    step: "02",
    title: "Smart Sentiment Split",
    desc: "Customers tap a quick star rating. Happy 4–5★ visitors go straight to Google; 1–3★ ratings stay private.",
    borderColor: "border-[#ffe17c]",
    badgeBg: "bg-[#ffe17c] text-black",
  },
  {
    step: "03",
    title: "Boost Rank & Recover",
    desc: "Watch your Google Online Profile climb to #1 while management resolves private feedback before it goes public.",
    borderColor: "border-white",
    badgeBg: "bg-white text-black",
  },
];

const industries = [
  {
    icon: Utensils,
    persona: "Food & Dining",
    sub: "Restaurants, cafes, bakeries & bars",
    desc: "Route happy diners straight to your Google Online Profile while catching kitchen or service complaints privately.",
    spot: "Table tents, menus & bill folders",
    variant: "sage",
  },
  {
    icon: Scissors,
    persona: "Salons & Spas",
    sub: "Barbers, stylists, nail bars & aesthetics",
    desc: "New clients pick stylists by star ratings. Capture glowing 5-star Google reviews in 10 seconds from the chair.",
    spot: "Styling mirrors & checkout desk",
    variant: "yellow",
  },
  {
    icon: Stethoscope,
    persona: "Clinics & Healthcare",
    sub: "Dental, chiro, physio & medical practices",
    desc: "Handle patient concerns privately while encouraging satisfied patients to boost your Google Online Profile to #1.",
    spot: "Reception & appointment cards",
    variant: "dark",
  },
  {
    icon: Wrench,
    persona: "Home Services & Trades",
    sub: "Plumbers, HVAC, electricians & cleaners",
    desc: "Homeowners never hire without checking reviews. Collect verified 5-star Google ratings right after the job.",
    spot: "Digital invoices & leave-behind cards",
    variant: "sage",
  },
  {
    icon: Car,
    persona: "Auto & Detailing",
    sub: "Mechanics, body shops & tire centers",
    desc: "Auto repair runs on trust. Turn customer relief into verified Google ratings right upon vehicle pickup.",
    spot: "Key tags & invoice footers",
    variant: "yellow",
  },
  {
    icon: Store,
    persona: "Retail & Boutiques",
    sub: "Local shops, agencies & fitness studios",
    desc: "Convert everyday foot traffic and client visits into a dominating Google Online Profile that beats competitors.",
    spot: "POS counter & shopping bags",
    variant: "dark",
  },
] as const;

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Bistro & Cafe Owner",
    text: "TrueRepp helped us jump from 3.4 to 4.8 stars on Google. Bad table experiences now reach me privately instead of ending up on our public profile!",
    rating: 5,
  },
  {
    name: "Elena Rostova",
    role: "Salon & Spa Founder",
    text: "Clients scan our QR stand right at the styling chair. We collected over 180 verified five-star Google reviews in just 3 months.",
    rating: 5,
  },
  {
    name: "Dr. David Patel",
    role: "Dental Clinic Director",
    text: "The private feedback route is a lifesaver. We resolve patient concerns immediately while happy patients rapidly boost our Google Online Profile.",
    rating: 5,
  },
];

const pricingPlans = [
  {
    id: "starter",
    name: "Starter",
    price: "25",
    desc: "Perfect for single-location local businesses",
    features: [
      "Up to 10 locations",
      "Basic analytics",
      "Email support",
      "100 review requests/month",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    price: "40",
    desc: "For growing brands & multi-staff teams",
    features: [
      "Unlimited locations",
      "Advanced analytics",
      "Priority support",
      "Unlimited review requests",
      "AI Response Assistant",
    ],
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "90",
    desc: "For franchises & multi-branch agencies",
    features: [
      "All Professional features",
      "Dedicated account manager",
      "Custom integrations",
      "API access",
      "White-label options",
    ],
  },
];

const faqs = [
  {
    q: "Is TrueRepp suitable for a brand new business starting with zero reviews?",
    a: "Yes! Early customer trust is everything. TrueRepp helps you collect your first 20–50 verified 5-star Google reviews in your opening weeks to rapidly build your Google Online Profile, while catching initial operational hiccups privately.",
  },
  {
    q: "How does TrueRepp protect my business from negative reviews?",
    a: "When a customer rates 1, 2, or 3 stars, TrueRepp directs them to a private feedback form with optional contact details so you can fix the issue immediately. Only 4 and 5-star happy customers are guided to leave a public review on Google.",
  },
  {
    q: "Do customers need to download an app?",
    a: "No app needed. Customers simply scan the QR code with their smartphone camera or tap a review link, and your mobile-optimized TrueRepp page opens in under 300ms.",
  },
  {
    q: "Where should I place my TrueRepp QR code?",
    a: "Place your custom QR code wherever you interact with customers: restaurant dining tables, check folders, styling mirrors, reception desks, service counters, digital invoices, or takeaway packaging.",
  },
  {
    q: "How fast can I get set up?",
    a: "Setup takes under 2 minutes. Enter your business name, paste your Google review link, and your custom QR code is ready to print and deploy.",
  },
];

export default function Landing() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <>
      <SEO
        title="TrueRepp – 5-Star Google Reviews & Profile Boost"
        description="Collect authentic 5-star Google reviews and resolve customer complaints privately. TrueRepp rapidly boosts your Google Online Profile and search ranking."
        canonical="https://truerepp.com/"
      />

      <div className="min-h-screen overflow-x-hidden bg-white font-body text-black selection:bg-[#ffe17c] selection:text-black">
        {/* Fixed Neo-Brutalist Navigation */}
        <header className="fixed inset-x-0 top-0 z-50 h-20 border-b-2 border-black bg-[#ffe17c]">
          <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Left: Logo */}
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#ffe17c] bg-black ring-2 ring-black">
                <BookmarkIcon className="h-5 w-5 text-[#ffe17c]" />
              </div>
              <span className="font-display text-2xl font-extrabold tracking-tight text-black">
                TrueRepp
              </span>
            </Link>

            {/* Center: Horizontal Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-8 md:flex"
            >
              <a
                href="#features"
                className="text-sm font-bold text-black transition-opacity hover:opacity-70"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-sm font-bold text-black transition-opacity hover:opacity-70"
              >
                How It Works
              </a>
              <a
                href="#industries"
                className="text-sm font-bold text-black transition-opacity hover:opacity-70"
              >
                Industries
              </a>
              <a
                href="#pricing"
                className="text-sm font-bold text-black transition-opacity hover:opacity-70"
              >
                Pricing
              </a>
            </nav>

            {/* Right: Actions */}
            <div className="hidden items-center gap-4 md:flex">
              <Link
                to="/auth"
                className="text-sm font-bold text-black transition-opacity hover:opacity-70"
              >
                Log In
              </Link>
              <Link
                to="/auth?mode=signup"
                className="neo-push-btn-sm bg-black px-5 py-2.5 text-sm font-bold text-white"
              >
                Start Free Trial
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black bg-white text-black neo-shadow-sm md:hidden"
              onClick={() => setIsMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation"
              aria-expanded={isMobileNavOpen}
            >
              {isMobileNavOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Full-Screen Mobile Navigation Overlay */}
          {isMobileNavOpen && (
            <div className="fixed inset-x-0 top-20 bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#171e19] px-5 py-7 text-white md:hidden">
              <div className="space-y-3">
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#b7c6c2]">
                  Navigation
                </p>
                {[
                  { num: "01", label: "Features", href: "#features" },
                  { num: "02", label: "How It Works", href: "#how-it-works" },
                  { num: "03", label: "Industries", href: "#industries" },
                  { num: "04", label: "Pricing", href: "#pricing" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileNavOpen(false)}
                    className="flex items-center justify-between rounded-2xl border-2 border-black bg-[#272727] px-5 py-4 transition-colors active:bg-[#ffe17c] active:text-black"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black bg-[#ffe17c] font-display text-xs font-extrabold text-black">
                        {item.num}
                      </span>
                      <span className="font-display text-2xl font-extrabold tracking-tight">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight className="h-5 w-5 text-[#ffe17c]" />
                  </a>
                ))}
              </div>

              <div className="mt-8 space-y-3 border-t-2 border-[#272727] pt-6">
                <Link
                  to="/auth?mode=signup"
                  onClick={() => setIsMobileNavOpen(false)}
                  className="neo-push-btn flex w-full items-center justify-center gap-2 bg-[#ffe17c] py-4 text-base font-extrabold text-black"
                >
                  Start Free Trial
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/auth"
                  onClick={() => setIsMobileNavOpen(false)}
                  className="neo-push-btn-sm block w-full bg-white py-3.5 text-center text-sm font-bold text-black"
                >
                  Log In to Dashboard
                </Link>
                <p className="pt-2 text-center text-xs font-medium text-[#b7c6c2]">
                  90s setup • No app downloads • Cancel anytime
                </p>
              </div>
            </div>
          )}
        </header>

        {/* Hero Section */}
        <section className="neo-dot-pattern border-b-2 border-black bg-[#ffe17c] pb-16 pt-32 sm:pb-24 sm:pt-36">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            {/* Left Column */}
            <div className="space-y-7 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-black bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-black neo-shadow-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] border border-black" />
                NEW: Smart QR Review Routing 2.0
              </div>

              <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tighter text-black sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                TURN HAPPY <span className="neo-text-stroke">VISITS</span> INTO{" "}
                <span className="inline-block border-2 border-black bg-white px-3 py-0.5 neo-shadow-sm">
                  5-STAR
                </span>{" "}
                REVIEWS.
              </h1>

              <p className="max-w-xl text-lg font-medium leading-relaxed text-black/85 sm:text-xl">
                Stop losing customers to one public 1-star rant. TrueRepp routes
                4 &amp; 5-star ratings straight to your Google Online Profile
                while catching complaints privately in seconds.
              </p>

              {/* CTA Group */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/auth?mode=signup"
                  className="neo-push-btn inline-flex items-center gap-2.5 bg-black px-7 py-4 text-base font-bold text-white"
                >
                  Start Getting 5-Star Reviews
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href="#how-it-works"
                  className="neo-push-btn-sm inline-flex items-center gap-2.5 bg-white px-6 py-4 text-base font-bold text-black"
                >
                  <Play className="h-4 w-4 fill-black" />
                  See How It Works
                </a>
              </div>

              {/* Formcast-inspired Stat + Quick Trust Strip */}
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <div className="inline-flex items-center gap-4 rounded-xl border-2 border-black bg-white px-4 py-2.5 neo-shadow-sm">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-black/60">
                      AVG. SETUP TIME
                    </p>
                    <p className="font-display text-2xl font-extrabold leading-none text-black">
                      90
                      <span className="ml-0.5 inline-block bg-[#ffe17c] px-1 text-black">
                        s
                      </span>
                    </p>
                  </div>
                  <div className="h-8 w-[2px] bg-black" />
                  <p className="text-xs font-bold uppercase tracking-wide text-black">
                    NO APP DOWNLOADS
                    <br />
                    1-TAP GOOGLE SYNC
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs font-bold text-black">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4" />
                    Cancel anytime
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4" />
                    Works on any phone
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Browser Mockup Dashboard */}
            <div className="relative lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border-2 border-black bg-white neo-shadow-xl">
                {/* Black Browser Header Bar */}
                <div className="flex items-center justify-between border-b-2 border-black bg-black px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                    <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                    <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="rounded-md bg-[#272727] px-3 py-1 text-[11px] font-medium text-white/75">
                    app.truerepp.com/dashboard
                  </div>
                  <div className="w-8" />
                </div>

                {/* Dashboard Body */}
                <div className="space-y-4 p-5 sm:p-6">
                  {/* Top Summary */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-black/60">
                        GOOGLE PROFILE RATING
                      </p>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="font-display text-4xl font-extrabold tracking-tight text-black">
                          4.9★
                        </span>
                        <span className="text-xs font-bold text-black/70">
                          from 1,284 reviews
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border-2 border-black bg-[#ffe17c] px-3 py-1 text-xs font-bold text-black">
                      <TrendingUp className="h-3.5 w-3.5" />
                      +38%
                    </span>
                  </div>

                  {/* Two Internal Cards: White + Charcoal */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border-2 border-black bg-white p-3.5">
                      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black bg-[#ffe17c]">
                        <QrCode className="h-4 w-4 text-black" />
                      </div>
                      <p className="text-xs font-bold text-black/70">
                        Google Routed
                      </p>
                      <p className="font-display text-2xl font-extrabold text-black">
                        1,190
                      </p>
                    </div>

                    <div className="rounded-xl border-2 border-black bg-[#171e19] p-3.5 text-white">
                      <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-[#272727]">
                        <Shield className="h-4 w-4 text-[#ffe17c]" />
                      </div>
                      <p className="text-xs font-bold text-white/70">
                        Shielded Privately
                      </p>
                      <p className="font-display text-2xl font-extrabold text-white">
                        94
                      </p>
                    </div>
                  </div>

                  {/* Sage Analytics Panel */}
                  <div className="relative rounded-xl border-2 border-black bg-[#b7c6c2] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-black">
                        Weekly 5-Star Velocity
                      </span>
                      <span className="rounded-lg border-2 border-black bg-white px-2.5 py-1 text-[11px] font-bold text-black neo-shadow-sm">
                        Live Routing
                      </span>
                    </div>

                    {/* Crisp Geometric Bar Chart */}
                    <div className="flex h-20 items-end gap-2 pt-2">
                      {[38, 52, 46, 68, 74, 88, 100].map((height, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-t-md border-2 border-black bg-white transition-all"
                          style={{
                            height: `${height}%`,
                            backgroundColor: idx === 6 ? "#ffe17c" : "#ffffff",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Notification Card */}
              <div className="mt-4 inline-flex items-center gap-3 rounded-xl border-2 border-black bg-white px-4 py-2.5 neo-shadow-sm sm:absolute sm:-bottom-5 sm:-right-4 sm:mt-0">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-[#ffe17c]">
                  <Star className="h-4 w-4 fill-black text-black" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-black/60">
                    Just routed to Google
                  </p>
                  <p className="text-xs font-extrabold text-black">
                    5★ Review • Sarah J.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Marquee */}
        <section className="overflow-hidden border-b-2 border-black bg-[#171e19] py-5">
          <div className="neo-marquee-track items-center gap-10">
            {[...marqueeItems, ...marqueeItems].map((brand, idx) => (
              <div key={idx} className="flex items-center gap-10">
                <span className="font-display text-xl font-extrabold uppercase tracking-widest text-[#b7c6c2]/70 sm:text-2xl">
                  {brand}
                </span>
                <span className="text-[#ffe17c]">★</span>
              </div>
            ))}
          </div>
        </section>

        {/* Problem vs Solution */}
        <section className="border-b-2 border-black bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-2xl">
              <span className="inline-block rounded-full border-2 border-black bg-[#b7c6c2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-black">
                Why Reviews Break Businesses
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-black sm:text-5xl">
                Stop letting 1 bad day erase 100 great visits.
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {/* Card A: Problem */}
              <div className="rounded-3xl border-2 border-dashed border-zinc-400 bg-[#f4f4f5] p-8 opacity-80">
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border-2 border-zinc-400 bg-white px-3 py-1 text-xs font-bold uppercase text-zinc-700">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Without TrueRepp
                  </span>
                </div>
                <h3 className="mb-6 font-display text-2xl font-extrabold text-zinc-800">
                  Silent Happy Customers, Loud Complaints
                </h3>
                <ul className="space-y-4">
                  {problemPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-zinc-500 bg-white text-zinc-700">
                        <X className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                      <span className="text-sm font-medium leading-relaxed text-zinc-700 sm:text-base">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card B: Solution */}
              <div className="rounded-3xl border-2 border-black bg-[#ffe17c] p-8 neo-shadow-lg">
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-3 py-1 text-xs font-bold uppercase text-black">
                    <Zap className="h-3.5 w-3.5 fill-black" />
                    With TrueRepp
                  </span>
                </div>
                <h3 className="mb-6 font-display text-2xl font-extrabold text-black">
                  Automated 5-Star Growth &amp; Private Shield
                </h3>
                <ul className="space-y-4">
                  {solutionPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-black bg-black text-[#ffe17c]">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                      <span className="text-sm font-bold leading-relaxed text-black sm:text-base">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section
          id="features"
          className="neo-dot-pattern border-b-2 border-black bg-[#ffe17c] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-14 text-center">
              <span className="inline-block rounded-full border-2 border-black bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-black neo-shadow-sm">
                Built For Local Growth
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-black sm:text-5xl">
                Everything you need to own local search
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="group rounded-2xl border-2 border-black bg-white p-7 neo-shadow-sm transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl border-2 border-black bg-[#b7c6c2] transition-colors duration-200 group-hover:bg-[#ffe17c]">
                      <Icon className="h-7 w-7 text-black" />
                    </div>
                    <h3 className="mb-3 font-display text-2xl font-extrabold tracking-tight text-black">
                      {feature.title}
                    </h3>
                    <p className="text-sm font-medium leading-relaxed text-black/75 sm:text-base">
                      {feature.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works (Dark Mode Section) */}
        <section
          id="how-it-works"
          className="border-b-2 border-black bg-[#171e19] py-20 text-white"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <span className="inline-block rounded-full border-2 border-[#ffe17c] bg-[#272727] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#ffe17c]">
                3-Step Workflow
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-white sm:text-5xl">
                How TrueRepp Works
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base font-medium text-[#b7c6c2]">
                From QR scan to 5-star Google review in under 15 seconds.
              </p>
            </div>

            <div className="relative grid gap-10 md:grid-cols-3 md:gap-8">
              {/* Connecting Horizontal Line on Desktop */}
              <div
                aria-hidden="true"
                className="absolute left-[16%] right-[16%] top-12 hidden h-1 bg-[#272727] md:block"
              />

              {howItWorksSteps.map((item) => (
                <div
                  key={item.step}
                  className="relative flex flex-col items-center text-center"
                >
                  <div
                    className={`relative z-10 mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 ${item.borderColor} bg-[#171e19]`}
                  >
                    <span className="font-display text-3xl font-extrabold text-white">
                      {item.step}
                    </span>
                  </div>
                  <span
                    className={`mb-3 rounded-full px-3 py-0.5 text-xs font-bold uppercase ${item.badgeBg}`}
                  >
                    Step {item.step}
                  </span>
                  <h3 className="mb-2 font-display text-2xl font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="max-w-xs text-sm font-medium leading-relaxed text-[#b7c6c2]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Case Personas / Industries */}
        <section
          id="industries"
          className="border-b-2 border-black bg-white py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-block rounded-full border-2 border-black bg-[#ffe17c] px-4 py-1 text-xs font-bold uppercase tracking-wider text-black">
                  Who Needs TrueRepp?
                </span>
                <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-black sm:text-5xl">
                  Built for every local business
                </h2>
              </div>
              <Link
                to="/success-stories"
                className="neo-push-btn-sm inline-flex items-center gap-2 bg-white px-5 py-2.5 text-sm font-bold text-black self-start md:self-auto"
              >
                Explore Industry Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {industries.map((item) => {
                const Icon = item.icon;
                const cardStyle =
                  item.variant === "sage"
                    ? "bg-[#b7c6c2] text-black border-2 border-black"
                    : item.variant === "yellow"
                      ? "bg-[#ffe17c] text-black border-2 border-black neo-shadow-lg"
                      : "bg-[#272727] text-white border-2 border-black";

                return (
                  <div
                    key={item.persona}
                    className={`flex flex-col justify-between rounded-2xl p-7 ${cardStyle}`}
                  >
                    <div>
                      <div className="mb-5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-white px-3 py-1 text-xs font-bold text-black">
                          <Icon className="h-3.5 w-3.5" />
                          {item.persona}
                        </span>
                      </div>
                      <h3 className="mb-1 font-display text-2xl font-extrabold">
                        {item.sub}
                      </h3>
                      <p
                        className={`mt-3 text-sm font-medium leading-relaxed ${
                          item.variant === "dark"
                            ? "text-white/80"
                            : "text-black/80"
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>

                    <div
                      className={`mt-6 border-t-2 pt-4 text-xs font-bold uppercase tracking-wider ${
                        item.variant === "dark"
                          ? "border-white/20 text-[#ffe17c]"
                          : "border-black/20 text-black"
                      }`}
                    >
                      Best spot: {item.spot}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="border-b-2 border-black bg-white py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-14 text-center">
              <span className="inline-block rounded-full border-2 border-black bg-[#b7c6c2] px-4 py-1 text-xs font-bold uppercase tracking-wider text-black">
                Transparent Pricing
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-black sm:text-5xl">
                Plans that pay for themselves
              </h2>
              <p className="mt-3 text-base font-medium text-black/75">
                No contracts, no setup fees. Upgrade or cancel anytime.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {pricingPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl border-2 border-black p-8 ${
                    plan.popular
                      ? "bg-[#ffe17c] neo-shadow-lg"
                      : "bg-white neo-shadow-sm"
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-display text-2xl font-extrabold text-black">
                        {plan.name}
                      </h3>
                      {plan.popular && (
                        <span className="rounded-full border-2 border-black bg-black px-3 py-1 text-[11px] font-bold uppercase text-[#ffe17c]">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-black/75">
                      {plan.desc}
                    </p>

                    <div className="my-6 flex items-baseline gap-1">
                      <span className="font-display text-5xl font-extrabold tracking-tight text-black">
                        ${plan.price}
                      </span>
                      <span className="text-sm font-bold text-black/70">
                        /month
                      </span>
                    </div>

                    <ul className="mb-8 space-y-3">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-black bg-white">
                            <Check className="h-3 w-3 stroke-[3] text-black" />
                          </span>
                          <span className="text-sm font-bold text-black">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a href={getDodoCheckoutUrl(plan.id)} className="block">
                    <span
                      className={`block w-full py-3.5 text-center text-sm font-bold ${
                        plan.popular
                          ? "neo-push-btn bg-black text-white"
                          : "neo-push-btn-sm bg-[#ffe17c] text-black"
                      }`}
                    >
                      Get Started
                    </span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-b-2 border-black bg-[#b7c6c2] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-14 text-center">
              <span className="inline-block rounded-full border-2 border-black bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-black neo-shadow-sm">
                Customer Stories
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-black sm:text-5xl">
                Loved by local business owners
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="flex flex-col justify-between rounded-tr-3xl rounded-bl-3xl rounded-tl-[2px] rounded-br-[2px] border-2 border-black bg-white p-7 neo-shadow-sm"
                >
                  <div>
                    <div className="mb-4 flex gap-1">
                      {[...Array(t.rating)].map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-5 w-5 fill-[#ffbc2e] text-black"
                        />
                      ))}
                    </div>
                    <p className="text-base font-medium leading-relaxed text-black">
                      &ldquo;{t.text}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t-2 border-black/10 pt-4">
                    <p className="font-display text-lg font-extrabold text-black">
                      {t.name}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wider text-black/60">
                      {t.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-b-2 border-black bg-white py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <span className="inline-block rounded-full border-2 border-black bg-[#ffe17c] px-4 py-1 text-xs font-bold uppercase tracking-wider text-black">
                FAQ
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-black sm:text-5xl">
                Frequently asked questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-xl border-2 border-black bg-white p-5 neo-shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-extrabold text-black">
                    {faq.q}
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-[#ffe17c] text-xs font-bold transition-transform group-open:rotate-180">
                      ▼
                    </span>
                  </summary>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-black/75 sm:text-base">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="neo-dot-pattern border-b-2 border-black bg-[#ffe17c] py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-4xl font-extrabold tracking-tighter text-black sm:text-5xl md:text-6xl">
              Ready to dominate Google reviews in your city?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-black/80">
              Start collecting authentic 5-star ratings and catching private
              complaints today. Set up your QR stand in under 2 minutes.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                to="/auth?mode=signup"
                className="neo-push-btn inline-flex items-center gap-2.5 bg-black px-9 py-4 text-base font-bold text-white"
              >
                Create Your Free TrueRepp Account
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#171e19] py-16 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {/* Col 1: Brand */}
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#ffe17c] bg-black">
                    <BookmarkIcon className="h-5 w-5 text-[#ffe17c]" />
                  </div>
                  <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                    TrueRepp
                  </span>
                </div>
                <p className="text-sm font-medium leading-relaxed text-[#b7c6c2]">
                  Smart QR review routing software that boosts 5-star Google
                  Online Profiles and shields businesses from public complaints.
                </p>
              </div>

              {/* Col 2: Product */}
              <div>
                <h4 className="mb-4 font-display text-sm font-extrabold uppercase tracking-wider text-[#ffe17c]">
                  Product
                </h4>
                <ul className="space-y-2.5 text-sm font-medium text-[#b7c6c2]">
                  <li>
                    <Link
                      to="/features"
                      className="transition-colors hover:text-white"
                    >
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/pricing"
                      className="transition-colors hover:text-white"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/success-stories"
                      className="transition-colors hover:text-white"
                    >
                      Industry Solutions
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/blog"
                      className="transition-colors hover:text-white"
                    >
                      Reputation Blog
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Company & Legal */}
              <div>
                <h4 className="mb-4 font-display text-sm font-extrabold uppercase tracking-wider text-[#ffe17c]">
                  Information
                </h4>
                <ul className="space-y-2.5 text-sm font-medium text-[#b7c6c2]">
                  <li>
                    <Link
                      to="/about"
                      className="transition-colors hover:text-white"
                    >
                      About TrueRepp
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="transition-colors hover:text-white"
                    >
                      Contact Support
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/privacy"
                      className="transition-colors hover:text-white"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terms"
                      className="transition-colors hover:text-white"
                    >
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/security"
                      className="transition-colors hover:text-white"
                    >
                      Security &amp; Trust
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 4: Socials */}
              <div>
                <h4 className="mb-4 font-display text-sm font-extrabold uppercase tracking-wider text-[#ffe17c]">
                  Connect
                </h4>
                <div className="flex items-center gap-3">
                  <a
                    href="https://twitter.com/intent/tweet?text=Boost%20your%20Google%20Online%20Profile%20with%20TrueRepp&url=https://truerepp.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on X"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-600 bg-[#272727] text-xs font-extrabold text-white transition-colors hover:border-black hover:bg-[#ffe17c] hover:text-black"
                  >
                    X
                  </a>
                  <a
                    href="https://www.linkedin.com/sharing/share-offsite/?url=https://truerepp.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-600 bg-[#272727] text-xs font-extrabold text-white transition-colors hover:border-black hover:bg-[#ffe17c] hover:text-black"
                  >
                    IN
                  </a>
                  <a
                    href="https://www.facebook.com/sharer/sharer.php?u=https://truerepp.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Share on Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-600 bg-[#272727] text-xs font-extrabold text-white transition-colors hover:border-black hover:bg-[#ffe17c] hover:text-black"
                  >
                    FB
                  </a>
                </div>
                <p className="mt-4 text-xs font-medium text-[#b7c6c2]/70">
                  © {new Date().getFullYear()} TrueRepp. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

function BookmarkIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M5 2h14a1 1 0 0 1 1 1v19l-8-5-8 5V3a1 1 0 0 1 1-1z" />
    </svg>
  );
}
