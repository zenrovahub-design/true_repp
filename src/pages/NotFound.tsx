import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="neo-dot-pattern flex min-h-screen items-center justify-center bg-[#ffe17c] px-4 font-body">
      <div className="w-full max-w-md rounded-2xl border-2 border-black bg-white p-8 text-center neo-shadow-xl">
        <p className="mb-2 inline-block rounded-full border-2 border-black bg-[#b7c6c2] px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
          Error 404
        </p>
        <h1 className="font-display text-7xl font-extrabold tracking-tighter text-black">
          4<span className="neo-text-stroke">0</span>4
        </h1>
        <p className="mt-3 text-base font-medium text-black/75">
          Oops! The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link
          to="/"
          className="neo-push-btn-sm mt-6 inline-flex items-center gap-2 bg-black px-6 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
