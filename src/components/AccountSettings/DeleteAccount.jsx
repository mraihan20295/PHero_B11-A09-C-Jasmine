import { Link } from "react-router";

const DeleteAccount = () => {
  return (
    <div className="border border-gray-400 rounded">
      <h2 className="text-2xl font-semibold border-b border-gray-400 p-5">
        Delete Account
      </h2>
      <div className="p-5">
        <p>
          Once you delete your account, you will lose access to your packages.
          Please be certain.
        </p>

        <Link
          to="/settings/account/delete-account"
          className="btn btn-block btn-soft btn-error mt-5 mb-2"
        >
          Delete your account
        </Link>
      </div>
    </div>
  );
};

export default DeleteAccount;
