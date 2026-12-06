
import {
  BookOpen,
  LayoutDashboard,
  Clock3,
  BarChart3,
} from "lucide-react";

const links = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Tasks", icon: BookOpen },
  { label: "My subjects", icon: BookOpen },
  { label: "Study timer", icon: Clock3 },
  { label: "Progress", icon: BarChart3 },
];

export default function Sidebar({ active, onNavigate }) {
  return (
    <aside className="flex w-full flex-col bg-[#263f35] px-5 py-6 text-[#f4f0e6] transition-colors duration-300 dark:bg-[#111c19] md:min-h-screen md:w-64 md:shrink-0">

      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#d28b69] text-xl font-bold text-white">
          t.
        </div>

        <div>
          <p className="font-extrabold tracking-wide">twiga</p>
          <p className="text-xs text-[#c4d0c5]">STUDY SPACE</p>
        </div>
      </div>

      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.2em] text-[#aab9ad]">
        Workspace
      </p>

      <nav className="flex gap-2 overflow-x-auto md:flex-col">
        {links.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => onNavigate(label)}
            className={`flex min-w-fit items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition-colors ${
              active === label
                ? "bg-[#405b4c] text-white dark:bg-[#344b43]"
                : "text-[#d5dfd6] hover:bg-[#344d40] dark:hover:bg-[#24352f]"
            }`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

    </aside>
  );
}
