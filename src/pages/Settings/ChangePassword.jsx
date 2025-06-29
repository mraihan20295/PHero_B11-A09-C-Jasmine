import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const ChangePassword = () => {
  const { updateUserPassword } = use(AuthContext);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const navigate = useNavigate();
  const handleChangePassword = (e) => {
    e.preventDefault();
    const newPassword = e.target.password.value;
    updateUserPassword(newPassword)
      .then(() => {
        console.log("Password updated successfully");
        navigate(-1);
        e.target.reset();
      })
      .catch((error) => {
        console.error("Error updating password:", error);
      });
  };
  return (
    <div className="min-h-screen flex flex-col items-center bg-base-200">
      <Link to="/" className="mt-15 mb-5">
        <img
          src="../../LogoNoBgBlack.png"
          className="w-50 sm:w-70 mb-5"
          alt=""
        />
      </Link>
      <section className="relative bg-white rounded-xl shadow-2xl p-10 max-w-lg">
        <div>
          <h2 className="text-3xl font-bold mb-5">Change Password</h2>
          <p className="my-4">
            Your password should be at least 10 characters and must meet our
            password guidelines.
          </p>
          <p className="mb-2">Fields marked with (*) are required</p>
          <form onSubmit={handleChangePassword}>
            <fieldset className="fieldset validator">
              <legend className="fieldset-legend font-semibold text-base">
                New email address *
              </legend>
              <div className="relative">
                <input
                  type={isPasswordVisible ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  minlength="8"
                  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                  title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                  required
                  className="input validator w-full rounded-lg p-3 pr-10 focus:outline-none"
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
            <p className="validator-hint hidden">
              Must be more than 8 characters, including
              <br />
              At least one number
              <br />
              At least one lowercase letter
              <br />
              At least one uppercase letter
            </p>
            <button
              type="submit"
              className="btn btn-block font-semibold btn-lg mt-4"
            >
              Change Password
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ChangePassword;
