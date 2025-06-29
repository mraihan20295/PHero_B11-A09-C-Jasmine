import { use, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";

const ChangeEmail = () => {
  const { updateEmailonVerify } = use(AuthContext);
  const [emailSent, setEmailSent] = useState();

  const handleChangeEmail = (e) => {
    e.preventDefault();
    const newEmail = e.target.email.value;
    console.log(newEmail);
    updateEmailonVerify(newEmail)
      .then(() => {
        console.log("Verification email sent to new address");
        setEmailSent(newEmail);
        e.target.reset();
      })
      .catch((error) => {
        console.error("Error updating email:", error);
        alert("Failed to update email. Please try again.");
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
        <div className={`${emailSent ? "hidden" : "block"}`}>
          <h2 className="text-3xl font-bold mb-5">Edit Email Address</h2>
          <p className="my-4">
            We will update your email address upon verification. We will also
            send an email to the old address to confirm the change.
          </p>
          <form onSubmit={handleChangeEmail}>
            <fieldset className="fieldset validator">
              <legend className="fieldset-legend font-semibold text-base">
                New email address *
              </legend>
              <input
                type="email"
                name="email"
                placeholder="mail@site.com"
                className="input input-lg w-full"
                required
              />
            </fieldset>
            <div className="validator-hint hidden">
              Enter valid email address
            </div>
            <p className="text-sm text-gray-500 my-4">
              This will be used as your primary email address for account
              notifications and updates.
            </p>
            <button
              type="submit"
              className="btn btn-block font-semibold btn-lg"
            >
              Verify Email
            </button>
          </form>
        </div>

        {emailSent && (
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-bold mb-5">Verification Email Sent</h2>
            <p>
              A verification email has been sent to your new email address{" "}
              <span className="text-blue-700 underline">{emailSent}</span>.
              Please check your inbox and follow the instructions to complete
              the email change process.
            </p>
            <p>
              However, if do not wish to change your email, you can ignore the
              email to new address or wait for the notification email to be sent
              to your old email address, where you can cancel the email change
              request.
            </p>
            <p>
              Note that the notification email will be sent only after you
              verify your new email address.
            </p>
            <Link to={-1} className="btn">
              Go Back to Account Settings
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default ChangeEmail;
