import React, { use } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Navigate } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user, isLoading } = use(AuthContext);

  if (isLoading)
    return <span className="loading loading-bars loading-xl"></span>;

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default PrivateRoute;
