import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-foreground px-5">
      <div className="glass rounded-2xl p-8 sm:p-10 max-w-md w-full text-center space-y-5">
        <BrandLogo className="h-12 w-12 mx-auto" />
        <h1 className="text-5xl font-bold font-display gradient-text">404</h1>
        <p className="text-base text-muted-foreground">
          The page <span className="font-mono text-foreground">{location.pathname}</span> could not be found.
        </p>
        <Link
          to="/"
          className="gradient-bg text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity inline-flex items-center gap-2"
        >
          <ArrowLeft size={15} />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
