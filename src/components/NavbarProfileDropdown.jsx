import { use, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import {
  FaChevronDown,
  FaRegCreditCard,
  FaSignOutAlt,
  FaUser,
  FaUserCircle,
} from "react-icons/fa";
import { Link } from "react-router";
import { IoMdSettings } from "react-icons/io";

const NavbarProfileDropdown = () => {
  const { user, signOutUser } = use(AuthContext);
  const [imgSrc, setImgSrc] = useState(user.photoURL || "invalidURL");
  console.log(user.photoURL);
  const handleLogout = () => {
    signOutUser()
      .then(() => {
        console.log("User logged out successfully");
      })
      .catch((error) => {
        console.error("Error logging out:", error);
      });
  };
  return (
    <div>
      <button
        className="cursor-pointer"
        popoverTarget="popover-1"
        style={{ anchorName: "--anchor-1" }}
      >
        <div className="avatar group relative">
          <div className="w-10 transition-all hover:opacity-70 rounded-full">
            <img
              src={imgSrc}
              alt="User Avatar"
              referrerPolicy="no-referrer"
              onError={() => setImgSrc("blankProfile.svg")}
            />
          </div>
          <div className="absolute bottom-0 right-0 translate-x-1/10 translate-y-1/10 rounded-full p-0.5 border-2 border-white bg-black group-hover:bg-primary transition-all">
            <FaChevronDown className="text-white" size={10} />
          </div>
        </div>
      </button>
      <ul
        className="dropdown dropdown-end dropdown-hover	 menu w-52 rounded-box bg-base-100 shadow-sm"
        popover="auto"
        id="popover-1"
        style={{ positionAnchor: "--anchor-1" }}
      >
        <li className=" text-lg border-b-2 mb-2 border-gray-200">
          <p className="hover:bg-white cursor-auto">
            {" "}
            <FaUser /> {user?.email.slice(0, user.email.indexOf("@"))}
          </p>
        </li>
        <li>
          <Link className="flex">
            <IoMdSettings /> Account
          </Link>
        </li>
        <li>
          <Link className="flex">
            <FaRegCreditCard /> Billing Info
          </Link>
        </li>
        <li className="border-t-2 border-gray-200 mt-2 pt-1.5">
          <button onClick={handleLogout} className="flex text-base">
            <FaSignOutAlt /> Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default NavbarProfileDropdown;
