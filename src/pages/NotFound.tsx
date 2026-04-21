import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-4">
      <div className="text-center">
        <h1 className="font-heading text-7xl sm:text-9xl font-extrabold gradient-orange-text">404</h1>
        <p className="text-lg text-muted-foreground mt-4 mb-8">This page took a wrong turn.</p>
        <Link
          to="/"
          className="btn-gradient rounded-full px-6 py-3 font-semibold inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
