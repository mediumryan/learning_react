import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center h-screen bg-muted/40">
      <h1 className="text-4xl font-bold mt-36 mb-4">404 - Page Not Found</h1>
      <p className="text-lg mb-8">
        Sorry, the page you requested does not exist.
      </p>
      <Link
        to="/"
        className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition"
      >
        Go back home
      </Link>
    </div>
  );
};

export default NotFound;
