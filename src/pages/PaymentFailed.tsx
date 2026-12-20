import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  XCircle,
  RotateCcw,
  Home,
  HelpCircle,
  ShieldAlert,
} from "lucide-react";
import { getDodoCheckoutUrl } from "@/config/dodoPayments";
import SEO from "@/components/SEO";

export default function PaymentFailed() {
  const [searchParams] = useSearchParams();
  const planParam = searchParams.get("plan") || "starter";

  const retryCheckoutUrl = getDodoCheckoutUrl(planParam);

  return (
    <>
      <SEO title="Payment Incomplete | TrueRepp" noindex />
      <div className="neo-dot-pattern relative flex min-h-screen items-center justify-center bg-[#ffe17c] px-4 py-12 font-body text-black">
        <div className="w-full max-w-lg">
          {/* Failed Card */}
          <div className="overflow-hidden rounded-3xl border-2 border-black bg-white p-6 neo-shadow-xl sm:p-8">
            {/* Top Status Header */}
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-black bg-[#171e19] text-[#ffe17c] neo-shadow-sm">
                <XCircle className="h-9 w-9 text-[#ffe17c]" />
              </div>

              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border-2 border-black bg-[#b7c6c2] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-black">
                <ShieldAlert className="h-3 w-3 text-black" />
                Transaction Incomplete
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
                Payment Not Completed
              </h1>
              <p className="mt-2 text-xs font-medium leading-relaxed text-black/75 sm:text-sm">
                The checkout was canceled or the payment could not be processed. Don&apos;t worry, your card was not charged.
              </p>
            </div>

            {/* Help & Common Reasons */}
            <div className="mt-6 space-y-2.5 rounded-2xl border-2 border-black bg-[#f4f4f5] p-4 text-xs font-medium text-black sm:p-5">
              <p className="font-display text-sm font-extrabold text-black">Possible reasons:</p>
              <ul className="list-inside list-disc space-y-1.5 text-black/80">
                <li>The checkout session was canceled or timed out</li>
                <li>Test card details were entered incorrectly</li>
                <li>Bank or test gateway verification was interrupted</li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">
              <a href={retryCheckoutUrl} className="block w-full">
                <Button
                  size="lg"
                  className="neo-push-btn w-full bg-black py-6 text-sm font-bold text-white hover:bg-black"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Try Checkout Again
                </Button>
              </a>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <Link to="/#pricing" className="block w-full">
                  <Button
                    variant="outline"
                    size="sm"
                    className="neo-push-btn-sm w-full bg-white text-xs font-bold text-black hover:bg-[#ffe17c]"
                  >
                    View All Plans
                  </Button>
                </Link>

                <Link to="/" className="block w-full">
                  <Button
                    variant="outline"
                    size="sm"
                    className="neo-push-btn-sm w-full bg-white text-xs font-bold text-black hover:bg-[#ffe17c]"
                  >
                    <Home className="mr-1.5 h-3.5 w-3.5" />
                    Homepage
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Need Help Footer */}
          <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-bold text-black/75">
            <HelpCircle className="h-4 w-4 text-black" />
            <span>Need assistance? Contact our team at support@truerepp.com</span>
          </div>
        </div>
      </div>
    </>
  );
}
