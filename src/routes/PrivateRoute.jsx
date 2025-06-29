import React, { use } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Navigate } from "react-router";
import Loader from "../components/ui/Loader";

const PrivateRoute = ({ children }) => {
  const { user, isLoading } = use(AuthContext);

  if (isLoading) return <Loader />;

  if (!user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default PrivateRoute;
