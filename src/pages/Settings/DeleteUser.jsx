import { use, useState } from "react";
import { MdOutlineClose } from "react-icons/md";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";
import ReauthenticateUser from "../../components/AccountSettings/ReauthenticateUser";

const DeleteUser = () => {
  const { user, deleteAccount } = use(AuthContext);
  const [value, setValue] = useState("");
  const [requireReauth, setRequireReauth] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    deleteAccount()
      .then(() => {
        console.log("Account deleted successfully");
        navigate("/");
      })
      .catch((error) => {
        console.log("Error deleting account:", error);
        if (error.code === "auth/requires-recent-login") {
          setRequireReauth(true);
        } else {
          console.error("Error deleting account:", error);
          alert(error.message);
        }
      });
  };

  return (
    <>
      {requireReauth && <ReauthenticateUser />}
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
            <div className="flex gap-4">
              <h2 className="text-3xl font-bold mb-5">
                Are you sure you want to delete your account?
              </h2>
              <Link to={-1}>
                <MdOutlineClose size={40} className="hover:text-red-400" />
              </Link>
            </div>
            <p className="my-4">
              Please make sure that you've reviewed your packages before you
              continue.
            </p>
            <form onSubmit={handleSubmit}>
              <fieldset className="fieldset validator">
                <legend className="fieldset-legend font-semibold text-base">
                  To verify, type your email below:
                </legend>
                <input
                  type="email"
                  onChange={(e) => setValue(e.target.value)}
                  value={value}
                  placeholder={user?.email}
                  className="input input-lg w-full"
                  required
                />
              </fieldset>
              <button
                type="submit"
                className="btn btn-block btn-soft btn-error font-semibold btn-lg mt-4"
                disabled={value !== user?.email}
              >
                Delete this account
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
};

export default DeleteUser;
