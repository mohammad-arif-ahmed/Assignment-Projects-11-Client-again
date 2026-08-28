import { Outlet } from "react-router-dom";
import Navbar from "../components/shared/Navbar";

const MainLayout = () => {
  return (
    <div>
      <Navbar />

      <main className="min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;