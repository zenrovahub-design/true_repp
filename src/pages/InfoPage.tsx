import { Link } from "react-router-dom";
import { ArrowLeft, Check, Zap } from "lucide-react";
import SEO from "@/components/SEO";

type PageKey =
  | "features"
  | "pricing"
  | "success-stories"
  | "about"
  | "blog"
  | "contact"
  | "privacy"
  | "terms"
  | "security";

type InfoPageProps = {
  pageKey: PageKey;
};

type PageContent = {
  title: string;
  subtitle: string;
  points: string[];
};

const pageMetadataMap: Record<
  PageKey,
  { title: string; description: string; canonical: string }
> = {
  features: {
    title: "TrueRepp Features – Smart QR Routing & Reputation Shield",
    description:
      "Explore TrueRepp's smart review routing, private feedback interception, live owner dashboard, and multi-location Google profile analytics.",
    canonical: "https://truerepp.com/features",
  },
  pricing: {
    title: "TrueRepp Pricing – Simple Plans for Google Review Growth",
    description:
      "Transparent pricing for growing businesses. Smart QR review routing, private complaint recovery, and Google Online Profile boost starting at $10/mo.",
    canonical: "https://truerepp.com/pricing",
  },
  "success-stories": {
    title: "Who Needs TrueRepp – Solutions for Every Industry",
    description:
      "See how food & dining, healthcare clinics, beauty salons, trades, auto repair, and retail stores use TrueRepp to dominate Google search.",
    canonical: "https://truerepp.com/success-stories",
  },
  about: {
    title: "About TrueRepp – Empowering Businesses Through Customer Trust",
    description:
      "Learn how TrueRepp helps restaurants, clinics, salons, and service providers turn everyday customer feedback into powerful Google Online Profile growth.",
    canonical: "https://truerepp.com/about",
  },
  blog: {
    title: "TrueRepp Blog – Online Reputation & Review Growth Guides",
    description:
      "Actionable playbooks on customer feedback collection, online reputation management, and boosting your Google review rating.",
    canonical: "https://truerepp.com/blog",
  },
  contact: {
    title: "Contact TrueRepp – Dedicated Support for Business Operators",
    description:
      "Get in touch with the TrueRepp team. Dedicated support for QR placement, account setup, and Google profile reputation management.",
    canonical: "https://truerepp.com/contact",
  },
  privacy: {
    title: "Privacy Policy | TrueRepp",
    description:
      "Read the TrueRepp privacy policy regarding customer feedback security and data protection.",
    canonical: "https://truerepp.com/privacy",
  },
  terms: {
    title: "Terms of Service | TrueRepp",
    description:
      "Terms and conditions for using TrueRepp's review routing and feedback management services.",
    canonical: "https://truerepp.com/terms",
  },
  security: {
    title: "Security & Protection | TrueRepp",
    description:
      "Learn about the security practices and data protection standards implemented across TrueRepp.",
    canonical: "https://truerepp.com/security",
  },
};

const pageContentMap: Record<PageKey, PageContent> = {
  features: {
    title: "Features",
    subtitle:
      "Explore powerful tools to collect, manage, and convert customer feedback into growth.",
    points: [
      "Real-time analytics across ratings, sentiment, and response trends.",
      "QR code based feedback collection for fast in-person reviews.",
      "Smart response workflows for positive and negative feedback.",
      "Location-based performance tracking for multi-branch businesses.",
    ],
  },
  pricing: {
    title: "Pricing",
    subtitle:
      "Simple plans built around your team size, with smart QR routing and private complaint interception included on every tier.",
    points: [
      "Starter ($10/mo — Most Popular): 1 single shop, 1 smart QR code for 1 review platform, 4–5★ Google routing, and private complaint recovery.",
      "Professional ($50/mo): manage up to 10 businesses & 10 QR codes from a single management console, with full rating analytics and priority support.",
      "Enterprise ($90/mo): up to 50+ businesses & 50 seats, multi-platform review routing, and dedicated onboarding support.",
      "All plans include transparent monthly billing with no contracts or hidden fees.",
    ],
  },
  "success-stories": {
    title: "Who Needs True Repp Most?",
    subtitle:
      "Built for businesses across all categories where customer trust, Google Online Profile ranking, and ratings drive revenue.",
    points: [
      "Restaurants & Cafes: 94% of diners check your Google Online Profile before choosing where to eat. Catch service issues privately at tables before they hit Yelp.",
      "Salons, Spas & Beauty Studios: Clients trust personal appearance only to top-rated stylists. Capture positive reviews right at the styling chair.",
      "Dental & Healthcare Clinics: Patients research medical providers thoroughly. Resolve billing or wait-time confusion privately with leadership.",
      "Auto Repair & Mechanics: Win customer trust for high-ticket repairs by letting ecstatic drivers leave immediate 5-star Google reviews.",
      "Home Contractors (HVAC, Plumbing, Electrical): Homeowners check 4.5+ star ratings before letting technicians into their private homes.",
      "Retail, Boutiques & Services: Stand out from competitors with an authoritative, 5-star Google Online Profile that attracts new buyers daily.",
    ],
  },
  about: {
    title: "About",
    subtitle:
      "True Repp helps businesses build trust by turning customer voice into actionable insight.",
    points: [
      "Mission: make reputation growth simple for every business.",
      "Vision: every customer interaction should improve service quality.",
      "Values: transparency, speed, and customer-first execution.",
      "Focus: practical tools teams can use daily without complexity.",
    ],
  },
  blog: {
    title: "Blog",
    subtitle:
      "Actionable playbooks on feedback collection, online reputation, and customer experience.",
    points: [
      "How to get more 5-star reviews without being pushy.",
      "Best QR placement strategies for stores and restaurants.",
      "How to respond to negative feedback professionally.",
      "Using sentiment trends to prioritize service improvements.",
    ],
  },
  contact: {
    title: "Contact",
    subtitle:
      "Need help or a demo? Reach out and our team will guide your setup.",
    points: [
      "Support email: support@True Repp.com",
      "Sales email: sales@True Repp.com",
      "Response time: within 24 hours on business days.",
      "Onboarding support available for all paid plans.",
    ],
  },
  privacy: {
    title: "Privacy",
    subtitle:
      "Your data protection and responsible usage are core to how True Repp operates.",
    points: [
      "Data is encrypted in transit and at rest.",
      "Access controls restrict account and workspace permissions.",
      "Customer data is never sold to third parties.",
      "Users can request data export or deletion at any time.",
    ],
  },
  terms: {
    title: "Terms",
    subtitle:
      "Clear platform rules to keep usage safe, fair, and reliable for everyone.",
    points: [
      "Use the platform in compliance with applicable laws.",
      "Do not abuse review flows or manipulate public ratings.",
      "Service features may evolve with product improvements.",
      "Billing, cancellation, and refund terms are transparent.",
    ],
  },
  security: {
    title: "Security",
    subtitle:
      "Security practices designed to keep your reputation operations protected.",
    points: [
      "Role-based access for business members and admins.",
      "Audit-friendly event tracking across key actions.",
      "Continuous monitoring for suspicious activity.",
      "Regular updates and dependency patching.",
    ],
  },
};

export default function InfoPage({ pageKey }: InfoPageProps) {
  const content = pageContentMap[pageKey];
  const meta = pageMetadataMap[pageKey] || {
    title: `${content.title} | TrueRepp`,
    description: content.subtitle,
    canonical: `https://truerepp.com/${pageKey}`,
  };

  return (
    <>
      <SEO
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
      />
      <div className="min-h-screen bg-white font-body text-black">
        <header className="border-b-2 border-black bg-[#ffe17c]">
          <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-black bg-black">
                <Zap className="h-5 w-5 fill-[#ffe17c] text-[#ffe17c]" />
              </div>
              <span className="font-display text-2xl font-extrabold tracking-tight text-black">
                TrueRepp
              </span>
            </Link>
            <Link
              to="/"
              className="neo-push-btn-sm inline-flex items-center gap-2 bg-white px-4 py-2 text-sm font-bold text-black"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="inline-block rounded-full border-2 border-black bg-[#b7c6c2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-black">
              TrueRepp Guide
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tighter text-black sm:text-5xl">
              {content.title}
            </h1>
            <p className="mt-3 text-base font-medium text-black/75 sm:text-lg">
              {content.subtitle}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-black bg-[#ffe17c] p-6 neo-shadow-lg sm:p-8">
            <ul className="space-y-4">
              {content.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-xl border-2 border-black bg-white p-4 font-medium text-black"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-black bg-black text-[#ffe17c]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-black bg-[#171e19] p-6 text-white">
            <div>
              <p className="font-display text-xl font-extrabold">
                Ready to boost your Google Online Profile?
              </p>
              <p className="text-sm font-medium text-[#b7c6c2]">
                Set up your smart QR review stand in under 2 minutes.
              </p>
            </div>
            <Link
              to="/auth?mode=signup"
              className="neo-push-btn-sm bg-[#ffe17c] px-5 py-3 text-sm font-bold text-black"
            >
              Start Free Trial
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}
