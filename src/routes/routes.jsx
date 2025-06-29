import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AccountSettings from "../pages/Settings/AccountSettings";
import ChangeEmail from "../pages/Settings/ChangeEmail";
import ChangePassword from "../pages/Settings/ChangePassword";
import DeleteUser from "../pages/Settings/DeleteUser";
import EventDetails from "../pages/EventDetails";
import ErrorPage from "../pages/ErrorPage";
import PrivateRoute from "./PrivateRoute";
import Loader from "../components/ui/Loader";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        Component: Home,
        hydrateFallbackElement: (
          <span className="loading loading-bars loading-xl absolute inset-0 top-1/2 left-1/2"></span>
        ),
        loader: () => fetch("../../events.json"),
      },
      {
        path: "/settings/account",
        Component: AccountSettings,
      },

      {
        path: "events/:eventId/:name",
        element: (
          <PrivateRoute>
            <EventDetails />
          </PrivateRoute>
        ),
        hydrateFallbackElement: <Loader />,
        loader: async () => {
          return fetch("../../events.json");
        },
      },
    ],
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/settings/account/email",
    Component: ChangeEmail,
  },
  {
    path: "/settings/account/password",
    Component: ChangePassword,
  },
  {
    path: "/settings/account/delete-account",
    Component: DeleteUser,
  },
]);

export default router;
