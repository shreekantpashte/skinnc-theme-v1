import { Outlet, createFileRoute, Link, useRouter, redirect } from "@tanstack/react-router";
import { getSessionFn, logoutAdminFn } from "../server/auth";
import { LayoutDashboard, MessageSquare, PhoneCall, CreditCard, CalendarDays, Settings, LogOut, Menu } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin/_protected")({
  beforeLoad: async () => {
    const session = await getSessionFn();
    if (!session.isAuthenticated) {
      throw redirect({ to: '/admin/login' });
    }
    return { user: session.user };
  },
  component: AdminLayout,
});

function AdminLayout() {
  const { user } = Route.useRouteContext();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logoutAdminFn();
    window.location.href = "/admin/login";
  };

  const navItemClass = "flex items-center gap-3 px-4 py-3 text-[0.85rem] font-medium transition-colors hover:bg-[#E8E1D7] hover:text-[#3E3028] rounded-sm text-[#66574D]";
  const activeNavItemClass = "flex items-center gap-3 px-4 py-3 text-[0.85rem] font-medium transition-colors bg-[#E8E1D7]/50 text-[#3E3028] rounded-sm border-l-2 border-[#A49688]";

  const NavLinks = () => (
    <>
      <Link to="/admin/dashboard" className={navItemClass} activeProps={{ className: activeNavItemClass }}>
        <LayoutDashboard className="w-4 h-4" /> Dashboard
      </Link>
      <Link to="/admin/enquiries" className={navItemClass} activeProps={{ className: activeNavItemClass }}>
        <MessageSquare className="w-4 h-4" /> Enquiries
      </Link>
      <div className={navItemClass + " opacity-50 cursor-not-allowed"}><PhoneCall className="w-4 h-4" /> Follow-ups</div>
      <div className={navItemClass + " opacity-50 cursor-not-allowed"}><CreditCard className="w-4 h-4" /> Payments</div>
      <div className={navItemClass + " opacity-50 cursor-not-allowed"}><CalendarDays className="w-4 h-4" /> Reminders</div>
      <div className={navItemClass + " opacity-50 cursor-not-allowed"}><CalendarDays className="w-4 h-4" /> Calendar</div>
      <div className={navItemClass + " opacity-50 cursor-not-allowed"}><Settings className="w-4 h-4" /> Settings</div>
    </>
  );

  return (
    <div className="flex h-screen bg-[#F3EEE6] overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[#F9F6F0] border-r border-[#D5CCBF]/60 shadow-sm shrink-0">
        <div className="h-16 flex items-center px-6 border-b border-[#D5CCBF]/60">
          <Link to="/" className="text-[#3E3028] font-serif text-xl tracking-tight">SkinnĆ <span className="text-[#A49688] text-[0.65rem] font-sans uppercase tracking-[0.15em] ml-1">Admin</span></Link>
        </div>
        <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-1">
          <NavLinks />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-[#F9F6F0] border-b border-[#D5CCBF]/60 flex items-center justify-between px-4 md:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-[#66574D] p-1" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-[#3E3028] font-medium text-lg hidden md:block">Overview</h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#E8E1D7] border border-[#D5CCBF] flex items-center justify-center text-[#A49688] font-medium text-sm">
                {user?.email?.[0]?.toUpperCase()}
              </div>
              <span className="text-[0.8rem] text-[#66574D]">{user?.email}</span>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 text-[#A49688] hover:text-[#3E3028] transition-colors text-[0.8rem] uppercase tracking-[0.1em] font-medium">
              <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex">
            <div className="fixed inset-0 bg-[#3E3028]/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
            <div className="relative flex flex-col w-64 bg-[#F9F6F0] h-full shadow-lg border-r border-[#D5CCBF]/60">
              <div className="h-16 flex items-center px-6 border-b border-[#D5CCBF]/60">
                 <span className="text-[#3E3028] font-serif text-xl tracking-tight">SkinnĆ Admin</span>
              </div>
              <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-1">
                <NavLinks />
              </div>
            </div>
          </div>
        )}

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F3EEE6]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
