
import {
  Users,
  UserCheck,
  UserX,
  CalendarDays,
  ArrowUpRight,
  Clock
} from "lucide-react";

const statistics = [
  {
    title: "Total Employees",
    value: "248",
    change: "+12 this month",
    icon: Users,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Present Today",
    value: "216",
    change: "87% attendance",
    icon: UserCheck,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Absent Today",
    value: "18",
    change: "7% of workforce",
    icon: UserX,
    color: "bg-red-100 text-red-600"
  },
  {
    title: "Leave Requests",
    value: "14",
    change: "Awaiting review",
    icon: CalendarDays,
    color: "bg-orange-100 text-orange-600"
  }
];

const activities = [
  { name: "Ananya Sharma", action: "Joined the Engineering team", time: "09:15 AM" },
  { name: "Rahul Kumar", action: "Submitted a leave request", time: "10:30 AM" },
  { name: "Priya Nair", action: "Marked attendance", time: "09:45 AM" },
  { name: "Arjun Rao", action: "Updated employee profile", time: "11:20 AM" }
];

export default function Dashboard() {
  return (
    <div className="p-6 md:p-8 space-y-8">

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Overview
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Here's what's happening in your organization.
          </p>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
          + Add Employee
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"
            >
              <div className="flex justify-between items-center">
                <div className={`p-3 rounded-xl ${item.color}`}>
                  <Icon size={23} />
                </div>
                <ArrowUpRight size={19} className="text-slate-400" />
              </div>

              <p className="text-sm text-slate-500 mt-5">
                {item.title}
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-1">
                {item.value}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                {item.change}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="font-bold text-lg">Attendance Overview</h2>
              <p className="text-sm text-slate-400">
                Today's workforce attendance
              </p>
            </div>
            <Clock className="text-blue-600" />
          </div>

          <div className="space-y-5">
            {[
              { label: "Present", value: 87, color: "bg-green-500" },
              { label: "Absent", value: 7, color: "bg-red-500" },
              { label: "On Leave", value: 6, color: "bg-orange-500" }
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-semibold">{item.value}%</span>
                </div>

                <div className="w-full bg-slate-100 h-3 rounded-full">
                  <div
                    className={`${item.color} h-3 rounded-full`}
                    style={{ width: `${item.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-bold text-lg mb-5">Quick Summary</h2>

          <div className="space-y-5">
            <div>
              <p className="text-sm text-slate-500">Departments</p>
              <h3 className="text-2xl font-bold">8</h3>
            </div>
            <div className="border-t border-slate-100 pt-4">
              <p className="text-sm text-slate-500">New Employees</p>
              <h3 className="text-2xl font-bold">12</h3>
            </div>
            <div className="border-t border-slate-100 pt-4">
              <p className="text-sm text-slate-500">Pending Approvals</p>
              <h3 className="text-2xl font-bold text-orange-500">14</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold mb-5">Recent Activities</h2>

        <div className="space-y-5">
          {activities.map((activity) => (
            <div
              key={activity.name}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4 last:border-0"
            >
              <div>
                <p className="font-semibold text-sm">
                  {activity.name}
                </p>
                <p className="text-sm text-slate-500">
                  {activity.action}
                </p>
              </div>

              <span className="text-xs text-slate-400">
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
