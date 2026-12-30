
import { Bell, Search, UserCircle } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 px-8 py-5 flex items-center justify-between">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          Employee Dashboard
        </h2>
        <p className="text-sm text-slate-500">
          Welcome back! Here's your organization overview.
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-2 rounded-lg">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm w-32"
          />
        </div>

        <button className="relative text-slate-600">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 bg-red-500 w-2 h-2 rounded-full"></span>
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={34} className="text-blue-600" />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold">Admin</p>
            <p className="text-xs text-slate-400">HR Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}
