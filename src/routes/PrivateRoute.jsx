import React, { use } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { Navigate, useLocation } from "react-router";
import Loader from "../components/ui/Loader";

const PrivateRoute = ({ children }) => {
  const { user, isLoading } = use(AuthContext);
  const location = useLocation();

  if (isLoading) return <Loader />;

  if (!user) {
    return <Navigate state={location.pathname} to="/login" />;
  }

  return children;
};

export default PrivateRoute;
