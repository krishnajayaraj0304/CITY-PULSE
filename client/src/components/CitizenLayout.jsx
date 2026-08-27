import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function CitizenLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Outlet />
    </div>
  );
}
