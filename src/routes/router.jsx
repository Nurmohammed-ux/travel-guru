import { createBrowserRouter } from "react-router";
import Home from "../layouts/Home";
import Booking from "../layouts/Booking";
import Hero from "../components/Hero/Hero";
import Auth from "../layouts/Auth";
import Login from "../components/Login/Login";
import Register from "../components/Register/Register";
import PrivateRoute from "./PrivateRoute";

const loadingUI = (
  <div className="flex justify-center items-center h-screen text-4xl font-bold">
    L(
    <span className="inline-block text-[#F9A51A] animate-spin">O</span>
    )ADING...
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    loader: () => fetch("/places.json"),
    hydrateFallbackElement: loadingUI,
    children: [
      {
        index: true,
        element: <Hero />,
      },
      {
        path: "booking/:id",
        element: (
          <PrivateRoute>
            <Booking />
          </PrivateRoute>
        ),
        // Note: loaders here would trigger this fallback
      },
    ],
  },
  {
    path: "/auth",
    element: <Auth />,
    children: [
      {
        path: "login", // Matches /auth/login
        element: <Login />,
      },
      {
        path: "register", // Matches /auth/register
        element: <Register />,
      },
    ],
  },
]);

export default router;
