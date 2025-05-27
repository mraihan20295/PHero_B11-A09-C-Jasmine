import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import { FaGithub, FaGoogle, FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Register = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const { createUser, updateUser, isLoading } = use(AuthContext);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const photoURL = e.target.photoURL.value || undefined;
    const email = e.target.email.value;
    const password = e.target.password.value;
    // Handle registration logic here
    createUser(email, password)
      .then((userCredential) => {
        console.log(userCredential);
        updateUser({ displayName: `${firstName} ${lastName}`, photoURL })
          .then(() => {
            console.log("User updated successfully");
          })
          .catch((error) => {
            console.error("Error updating user:", error);
          });
        // User created successfully, redirect or show success message
        navigate("/");
      })
      .catch((error) => {
        console.error("Error creating user:", error);
      });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-base-200">
      <Link to="/">
        <img src="LogoNoBgBlack.png" className="w-60 sm:w-80 mb-5" alt="" />
      </Link>

      <div className="max-w-xl w-11/12 p-10 sm:p-12 bg-[#13131a] rounded-3xl overflow-hidden shadow-2xl">
        <h1 className="text-white text-2xl md:text-4xl font-semibold mb-2">
          Create an account
        </h1>
        <p className="text-gray-400 mb-8">
          Already have an account?{" "}
          <Link
            to="/login"
            href="https://abhirajk.vercel.app/"
            className="text-white hover:underline"
          >
            Log in
          </Link>
        </p>
        <form onSubmit={handleRegister} className="grid gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First name"
              required
              className="w-full bg-[#1c1c24] text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last name"
              required
              className="w-full bg-[#1c1c24] text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <input
            type="text"
            name="photoURL"
            placeholder="Photo URL (optional)"
            className="w-full bg-[#1c1c24] text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="w-full bg-[#1c1c24] text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="relative">
            <input
              type={isPasswordVisible ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              required
              className="w-full bg-[#1c1c24] text-white rounded-lg p-3 pr-10 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="button"
              onClick={() => setIsPasswordVisible(!isPasswordVisible)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <div
                className="tooltip"
                data-tip={isPasswordVisible ? "Hide Password" : "Show Password"}
              >
                {isPasswordVisible ? (
                  <FaRegEyeSlash size={22} color="gray" />
                ) : (
                  <FaRegEye size={20} color="gray" />
                )}
              </div>
            </button>
          </div>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              required
              className="checkbox checkbox-sm checkbox-primary"
            />
            <span className="text-gray-400">
              I agree to the{" "}
              <a href="#" className="text-white hover:underline">
                Terms & Conditions
              </a>
            </span>
          </label>
          <button type="submit" className="btn btn-primary btn-lg rounded-lg">
            {isLoading ? (
              <span className="loading loading-spinner loading-sm"></span>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        {/* Sign in with Providers */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-[#13131a] text-gray-400">
              Or register with
            </span>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 bg-[#1c1c24] text-white rounded-lg p-3 hover:bg-[#25252e] transition-colors"
          >
            <FaGoogle />
            <a href="#">Google</a>
          </button>
          <button
            type="button"
            className=" w-full flex items-center justify-center gap-2 bg-[#1c1c24] text-white rounded-lg p-3 hover:bg-[#25252e] transition-colors"
          >
            <FaGithub />
            <a href="#">Github</a>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
