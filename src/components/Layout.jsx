
import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const navigation = {
    "/dashboard": "Overview",
    "/tasks": "Tasks",
    "/subjects": "My subjects",
    "/timer": "Study timer",
    "/progress": "Progress",
  };

  const active = navigation[location.pathname] || "Overview";

  function handleNavigate(label) {
    const routes = {
      Overview: "/dashboard",
      Tasks: "/tasks",
      "My subjects": "/subjects",
      "Study timer": "/timer",
      Progress: "/progress",
    };

    if (routes[label]) {
      navigate(routes[label]);
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f0e6] text-[#263f35] transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100 md:flex">

      <Sidebar
        active={active}
        onNavigate={handleNavigate}
      />

      <div className="min-w-0 flex-1">
        <Header
          search={search}
          onSearch={setSearch}
        />

        <main className="mx-auto max-w-[1500px] p-4 transition-colors duration-300 md:p-8">
          <Outlet context={{ search, setSearch }} />
        </main>
      </div>

    </div>
  );
}
