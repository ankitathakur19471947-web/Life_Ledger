import { Link, useLocation } from "wouter";
import { Home, ShieldAlert, User, Activity, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "./ui/button";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/admin", icon: ShieldAlert, label: "Admin" },
    { href: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full md:w-[480px] bg-white min-h-screen md:h-screen md:max-h-screen relative flex flex-col md:shadow-2xl md:overflow-hidden md:border-x border-gray-200">

        {/* Header */}
        <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-between px-5 shrink-0 z-30 absolute top-0 w-full shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-md">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="font-black text-lg tracking-tight text-gray-900">LifeLine</span>
          </div>
          <div className="flex items-center gap-2">
            {user && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-500 hidden sm:block">{user.firstName}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => logout()}
                  className="w-8 h-8 rounded-full hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full relative overflow-x-hidden overflow-y-auto pt-14 pb-20">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="h-[70px] bg-white border-t border-gray-100 flex items-center justify-around px-3 shrink-0 z-30 absolute bottom-0 w-full shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} className="flex-1">
                <div className={`flex flex-col items-center justify-center w-full py-1 gap-0.5 transition-all duration-200 ${isActive ? "text-blue-600" : "text-gray-400 hover:text-gray-600"}`}>
                  <div className={`p-2 rounded-2xl transition-all duration-200 ${isActive ? "bg-blue-100" : ""}`}>
                    <item.icon className={`w-6 h-6 ${isActive ? "fill-blue-100" : ""}`} />
                  </div>
                  <span className={`text-[10px] font-bold ${isActive ? "text-blue-600" : "text-gray-400"}`}>{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
