
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  ClipboardList,
  UserCircle,
  Settings,
  Building2
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Employees", path: "/employees", icon: Users },
  { name: "Attendance", path: "/attendance", icon: CalendarCheck },
  { name: "Leave Management", path: "/leaves", icon: ClipboardList },
  { name: "My Profile", path: "/profile", icon: UserCircle },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white p-5 flex flex-col">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-blue-600 p-2 rounded-xl">
          <Building2 size={25} />
        </div>
        <div>
          <h1 className="text-xl font-bold">EmployeeHub</h1>
          <p className="text-xs text-slate-400">Management System</p>
        </div>
      </div>

      <p className="text-xs text-slate-500 font-semibold mb-4">
        MAIN MENU
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.path}
              href={item.path}
              className="flex items-center gap-3 p-3 rounded-xl text-slate-300 hover:bg-blue-600 hover:text-white transition"
            >
              <Icon size={19} />
              <span className="text-sm font-medium">
                {item.name}
              </span>
            </a>
          );
        })}
      </nav>

      <div className="mt-auto">
        <a
          href="/profile"
          className="flex items-center gap-3 p-3 rounded-xl text-slate-300 hover:bg-slate-800"
        >
          <Settings size={19} />
          <span className="text-sm">Settings</span>
        </a>

        <div className="border-t border-slate-800 mt-5 pt-5">
          <p className="font-semibold text-sm">Admin User</p>
          <p className="text-xs text-slate-400">Administrator</p>
        </div>
      </div>
    </aside>
  );
}
