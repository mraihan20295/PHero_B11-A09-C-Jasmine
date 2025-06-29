import { use } from "react";
import DeleteAccount from "../../components/AccountSettings/DeleteAccount";
import EditEmailPass from "../../components/AccountSettings/EditEmailPass";
import EditProfileInfo from "../../components/AccountSettings/EditProfileInfo";
import { AuthContext } from "../../contexts/AuthContext";

const AccountSettings = () => {
  const { user } = use(AuthContext);
  return (
    <>
      {!user ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="loading loading-bars loading-xl"></span>
        </div>
      ) : (
        <div className="blockContainer mb-18">
          <h2 className="text-4xl font-bold mb-8">Account Settings</h2>
          <div className="grid grid-cols-2 gap-6">
            <EditProfileInfo />
            <div className="flex flex-col gap-6">
              <EditEmailPass />
              <DeleteAccount />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AccountSettings;
