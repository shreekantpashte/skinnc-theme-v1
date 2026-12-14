import { createFileRoute } from "@tanstack/react-router";
import { Users, UserPlus, PhoneForwarded, IndianRupee } from "lucide-react";

export const Route = createFileRoute("/admin/_protected/dashboard")({
  head: () => ({
    meta: [{ title: "Dashboard — SkinnĆ Admin" }],
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-serif text-[#3E3028] mb-1">Welcome back</h2>
        <p className="text-[#66574D] text-[0.9rem]">Here is your clinic overview for today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {/* Metric Cards */}
        <div className="bg-[#F9F6F0] p-6 rounded-md shadow-sm border border-[#D5CCBF]/60 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[#66574D] text-[0.75rem] uppercase tracking-[0.1em] font-medium">Total Enquiries</h3>
            <Users className="w-4 h-4 text-[#A49688]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif text-[#3E3028]">0</span>
          </div>
        </div>

        <div className="bg-[#F9F6F0] p-6 rounded-md shadow-sm border border-[#D5CCBF]/60 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[#66574D] text-[0.75rem] uppercase tracking-[0.1em] font-medium">New Enquiries</h3>
            <UserPlus className="w-4 h-4 text-[#A49688]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif text-[#3E3028]">0</span>
            <span className="text-[0.75rem] text-[#6A5145] font-medium">This Week</span>
          </div>
        </div>

        <div className="bg-[#F9F6F0] p-6 rounded-md shadow-sm border border-[#D5CCBF]/60 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[#66574D] text-[0.75rem] uppercase tracking-[0.1em] font-medium">Today's Follow-ups</h3>
            <PhoneForwarded className="w-4 h-4 text-[#A49688]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif text-[#3E3028]">0</span>
          </div>
        </div>

        <div className="bg-[#F9F6F0] p-6 rounded-md shadow-sm border border-[#D5CCBF]/60 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[#66574D] text-[0.75rem] uppercase tracking-[0.1em] font-medium">Pending Payments</h3>
            <IndianRupee className="w-4 h-4 text-[#A49688]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-serif text-[#3E3028]">0</span>
          </div>
        </div>
      </div>

      {/* Main Panel Content */}
      <div className="bg-[#F9F6F0] rounded-md shadow-sm border border-[#D5CCBF]/60 min-h-[400px]">
        <div className="px-6 py-5 border-b border-[#D5CCBF]/60">
          <h3 className="text-[#3E3028] font-medium">Recent Activity</h3>
        </div>
        <div className="p-12 flex flex-col items-center justify-center text-center h-[300px]">
          <div className="w-12 h-12 rounded-full bg-[#E8E1D7] flex items-center justify-center mb-4">
            <Users className="w-5 h-5 text-[#A49688]" />
          </div>
          <p className="text-[#3E3028] font-medium mb-1">No recent enquiries</p>
          <p className="text-[#66574D] text-[0.85rem] max-w-sm mx-auto">
            Once you connect the public contact form to the database, new patient enquiries will appear here automatically.
          </p>
        </div>
      </div>
    </div>
  );
}
