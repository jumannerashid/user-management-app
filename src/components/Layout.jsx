import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Header from "./Header.jsx";
import "../App.css";

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Sidebar open={open} close={() => setOpen(false)} />

      <div className="main">
        <Header toggleSidebar={() => setOpen(true)} />
        <div className="content">
          <Outlet />
        </div>
      </div>

      {open && <div className="backdrop" onClick={() => setOpen(false)} />}
    </>
  );
}
