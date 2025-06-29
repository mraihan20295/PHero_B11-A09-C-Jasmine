import { use } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { Link } from "react-router";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa6";

const EditEmailPass = () => {
  const { user } = use(AuthContext);
  return (
    <div className="border border-gray-400 rounded">
      <h2 className="text-2xl font-semibold border-b border-gray-400 p-5">
        Email & Password
      </h2>
      <div className="p-5">
        <input
          type="email"
          placeholder={user?.email}
          className="input w-full text-lg placeholder:!text-gray-500 border !border-gray-400 mb-4"
          disabled
        />
        <p>This email will be used for your account security and recovery</p>

        <div className="flex gap-4 mt-6 mb-3">
          <Link to="/settings/account/email" className="btn">
            <MdEmail size={15} /> Change Email
          </Link>
          <Link to="/settings/account/password" className="btn">
            <FaLock size={15} /> Change Password
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EditEmailPass;
