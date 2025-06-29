import React, { use, useState } from "react";
import { FaGithub, FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";
import { GithubAuthProvider, GoogleAuthProvider } from "firebase/auth";

const ReauthenticateUser = () => {
  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isReauthSuccessful, setIsReauthSuccessful] = useState(false);
  const { reAuthWithPassword, reAuthWithProvider } = use(AuthContext);
  const handleReauthWithPassword = (e) => {
    e.preventDefault();
    const password = e.target.password.value;
    reAuthWithPassword(password)
      .then(() => {
        console.log("Reauthentication successful");
        setIsReauthSuccessful(true);
      })
      .catch((error) => {
        console.error("Error reauthenticating:", error);
        alert(error.message);
      });
  };

  const handleReauthWithProvider = (provider) => {
    reAuthWithProvider(provider)
      .then(() => {
        console.log("Reauthentication with provider successful");
        setIsReauthSuccessful(true);
      })
      .catch((error) => {
        console.error("Error reauthenticating with provider:", error);
        alert(error.message);
      });
  };

  return (
    <>
      {isReauthSuccessful ? (
        ""
      ) : (
        <div className="min-h-screen flex flex-col items-center bg-base-200 ">
          <Link to="/" className="mt-15 mb-5">
            <img
              src="../../LogoNoBgBlack.png"
              className="w-50 sm:w-70 mb-5"
              alt=""
            />
          </Link>
          <section className="blockContainer relative bg-white rounded-xl shadow-2xl p-10 !max-w-lg">
            <div>
              <h2 className="text-3xl font-bold mb-5">
                Reauthenticate to continue
              </h2>

              <p className="my-4">
                For security reasons, we need you to reauthenticate before you
                can proceed with the next step.
              </p>
              <form onSubmit={handleReauthWithPassword}>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend font-semibold text-base">
                    Enter Account password
                  </legend>
                  <div className="relative">
                    <input
                      type={isPasswordVisible ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      required
                      className="input input-lg w-full rounded-lg p-3 pr-10 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                      className="absolute z-10 right-3 top-1/2 -translate-y-1/2 cursor-pointer"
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
                </fieldset>
                <button
                  type="submit"
                  className="btn btn-block btn-soft font-semibold btn-lg mt-4"
                >
                  Continue with Password
                </button>
              </form>

              <div className="divider">OR</div>
              <div className="flex flex-col gap-4">
                {/* Google */}
                <button
                  onClick={() => handleReauthWithProvider(googleProvider)}
                  className="btn btn-lg bg-white text-black border-[#e5e5e5] hover:shadow-md"
                >
                  <FcGoogle />
                  Continue with Google
                </button>
                {/* GitHub */}
                <button
                  onClick={() => handleReauthWithProvider(githubProvider)}
                  className="btn btn-lg bg-black text-white border-black hover:shadow-md"
                >
                  <FaGithub />
                  Continue with GitHub
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
};
export default ReauthenticateUser;
