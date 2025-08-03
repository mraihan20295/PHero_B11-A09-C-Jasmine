import { use, useEffect, useState } from "react";
import { FaGithub, FaGoogle, FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../contexts/AuthContext";

const Login = () => {
  const { signInUser, googleSignIn, user } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  //   if (user) navigate("/");
  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    setLoading(true);
    // Handle login logic here
    signInUser(email, password)
      .then((userCredential) => {
        setLoading(false);
        navigate(`${location.state || "/"}`);
      })
      .catch((error) => {
        console.error("Error signing in:", error);
      });
  };

  const handleGoogleSignIn = () => {
    googleSignIn()
      .then((userCredential) => {
        console.log("Google Sign In Successful", userCredential);
        navigate(`${location.state || "/"}`);
      })
      .catch((error) => {
        console.error("Error signing in with Google:", error);
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200">
      <div className="w-full max-w-sm p-6 m-4 bg-white rounded-xl shadow-lg dark:bg-gray-800">
        <Link to="/" className="flex justify-center mx-auto">
          <img src="LogoNoBgColor.png" alt="" />
        </Link>
        <form onSubmit={handleLogin} className="mt-6">
          <div>
            <label
              htmlFor="Email"
              className="block text-sm text-gray-800 dark:text-gray-200"
            >
              Your Email
            </label>
            <input
              type="text"
              name="email"
              required
              placeholder="example@example.com"
              className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border rounded-lg dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40"
            />
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm text-gray-800 dark:text-gray-200"
              >
                Password
              </label>
              <a
                href="#"
                className="text-xs text-gray-600 dark:text-gray-400 hover:underline"
              >
                Forget Password?
              </a>
            </div>
            <div className="relative">
              <input
                type={isPasswordVisible ? "text" : "password"}
                name="password"
                required
                placeholder="Your Password"
                className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border rounded-lg dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40"
              />
              <button
                type="button"
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                className="absolute z-50 right-3 top-1/2 -translate-y-1/2 mt-0.5 cursor-pointer"
              >
                <div
                  className="tooltip"
                  data-tip={
                    isPasswordVisible ? "Hide Password" : "Show Password"
                  }
                >
                  {isPasswordVisible ? (
                    <FaRegEyeSlash size={22} color="gray" />
                  ) : (
                    <FaRegEye size={20} color="gray" />
                  )}
                </div>
              </button>
            </div>
          </div>
          <div className="mt-6">
            <button className="w-full px-6 py-2.5 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-gray-800 rounded-lg hover:bg-gray-700 focus:outline-none focus:ring focus:ring-gray-300 focus:ring-opacity-50 cursor-pointer">
              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                `Sign In`
              )}
            </button>
          </div>
        </form>
        {/* Social Login */}
        <div className="flex items-center justify-between mt-4">
          <span className="w-1/5 border-b dark:border-gray-600 lg:w-1/5"></span>
          <p className="text-xs text-center text-gray-500 uppercase dark:text-gray-400">
            or login with Social Media
          </p>
          <span className="w-1/5 border-b dark:border-gray-400 lg:w-1/5"></span>
        </div>
        <div className="flex items-center mt-6 -mx-2">
          <button
            onClick={handleGoogleSignIn}
            type="button"
            className="flex items-center justify-center w-full px-6 py-2 mx-2 text-sm font-medium text-white transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:bg-blue-400 focus:outline-none cursor-pointer"
          >
            <FaGoogle />
            <span className="hidden mx-2 sm:inline">Sign in with Google</span>
          </button>
          <a
            href="#"
            className="p-2 mx-2 text-sm font-medium text-gray-500 transition-colors duration-300 transform bg-gray-300 rounded-lg hover:bg-gray-200"
          >
            <FaGithub size={20} />
          </a>
        </div>
        <p className="mt-8 text-xs font-light text-center text-gray-400">
          {" "}
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-gray-700 dark:text-gray-200 hover:underline"
          >
            Create One
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
