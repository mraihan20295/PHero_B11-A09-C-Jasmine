import { Link } from "react-router";
import Navbar from "../components/Navbar";

const ErrorPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar></Navbar>
      <div className="grow flex justify-center bg-gradient-to-r from-slate-200 to-gray-200 dark:from-gray-800 dark:to-gray-900 text-black dark:text-white">
        <div className="flex items-center justify-center px-2">
          <div className="text-center">
            <h1 className="text-9xl font-bold">404</h1>
            <p className="text-2xl font-medium mt-4">Oops! Page not found</p>
            <p className="mt-4 mb-8">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <Link
              to="/"
              className="px-6 py-3 bg-white font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300 ease-in-out dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
