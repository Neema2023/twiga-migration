
import { Bell, Search, Sun, Moon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { themeToggled } from "../features/ui/uiSlice";

export default function Header({ search, onSearch }) {
  const dispatch = useDispatch();

  const theme = useSelector((state) => state.ui.theme);
  const user = useSelector((state) => state.auth.user);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e8e3d8] bg-[#fbfaf6] px-5 py-4 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 md:px-9">

      <div>
        <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#8b968b] dark:text-slate-400">
          Monday, your learning day
        </p>

        <h1 className="mt-1 text-xl font-extrabold text-[#263f35] dark:text-white">
          Good to see you, {user?.name || "Learner"} <span>✦</span>
        </h1>
      </div>

      <div className="flex items-center gap-2">

        <label className="hidden items-center gap-2 rounded-xl border border-[#e6e1d6] bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-800 sm:flex">
          <Search size={16} className="text-[#849084] dark:text-slate-400" />

          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-36 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 dark:text-white dark:placeholder:text-slate-500"
          />
        </label>

        <button
          className="rounded-xl border border-[#e6e1d6] bg-white p-2.5 text-[#526457] transition-colors hover:bg-gray-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          aria-label="Notifications"
        >
          <Bell size={17} />
        </button>

        <button
          onClick={() => dispatch(themeToggled())}
          className="rounded-xl border border-[#e6e1d6] bg-white p-2.5 text-[#526457] transition-colors hover:bg-gray-100 dark:border-slate-700 dark:bg-slate-800 dark:text-yellow-400 dark:hover:bg-slate-700"
          aria-label="Toggle theme"
          title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {theme === "dark" ? (
            <Sun size={17} />
          ) : (
            <Moon size={17} />
          )}
        </button>

        <div className="grid h-10 w-10 place-items-center rounded-full bg-[#d9b58a] font-bold text-[#263f35]">
          {user?.name?.[0] || "G"}
        </div>

      </div>
    </header>
  );
}
