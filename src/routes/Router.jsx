import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import AllContests from "../pages/AllContests/AllContests";
import Leaderboard from "../pages/Leaderboard/Leaderboard";
import About from "../pages/About/About";
import HowItWorks from "../pages/HowITWorks/HowItWorks";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import NotFound from "../pages/NotFound/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "all-contests",
        element: <AllContests />,
      },
      {
        path: "leaderboard",
        element: <Leaderboard />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "how-it-works",
        element: <HowItWorks />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
]);

export default router;