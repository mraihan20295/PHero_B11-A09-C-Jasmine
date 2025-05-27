import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import NavbarProfileDropdown from "./NavbarProfileDropdown";

const Navbar = () => {
  const { user } = use(AuthContext);
  console.log(user);

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/about">About</NavLink>
      </li>
    </>
  );

  return (
    <div className="blockContainer navbar p-0">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content [&_a]:text-base bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow [&_li]:has-[.active]:bg-base-300 gap-3"
          >
            {links}
          </ul>
        </div>
        <Link className="">
          <img src="/LogoNoBgColor.png" alt="" />
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 py-0 text-base [&_li]:has-[.active]:bg-base-300 gap-3">
          {links}
        </ul>
      </div>
      <div className="navbar-end gap-3 [&_a]:text-base [&_a]:font-normal">
        <a className="btn btn-ghost">Create Event</a>
        {user ? (
          <NavbarProfileDropdown />
        ) : (
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn btn-ghost">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
