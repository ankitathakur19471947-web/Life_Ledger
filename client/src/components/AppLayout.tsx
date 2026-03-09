import { Link, useLocation } from "wouter";
import { Home, Activity, User, ShieldAlert, LogOut } from "lucide-react";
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
    <div className="min-h-screen bg-muted/30 md:bg-gray-100 flex justify-center">
      {/* Mobile App Container on Desktop */}
      <div className="w-full md:w-[480px] bg-background min-h-screen md:h-screen md:max-h-screen relative flex flex-col md:shadow-2xl md:overflow-hidden md:border-x border-border">
        
        {/* Header */}
        <header className="h-16 border-b border-border/50 bg-background/80 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-20 absolute top-0 w-full">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
              LL
            </div>
            <span className="font-bold text-lg tracking-tight">LifeLine</span>
          </div>
          {user && (
            <Button variant="ghost" size="icon" onClick={() => logout()}>
              <LogOut className="w-5 h-5 text-muted-foreground" />
            </Button>
          )}
        </header>

        {/* Main Content Area */}
        <main className="flex-1 w-full relative overflow-x-hidden overflow-y-auto pt-16 pb-20">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="h-20 bg-background border-t border-border flex items-center justify-around px-2 shrink-0 z-20 absolute bottom-0 w-full pb-safe">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} className="flex-1">
                <div className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-all duration-200 ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <div className={`p-2 rounded-xl transition-all duration-200 ${isActive ? 'bg-primary/10' : 'bg-transparent'}`}>
                    <item.icon className={`w-6 h-6 ${isActive ? 'fill-primary/20' : ''}`} />
                  </div>
                  <span className="text-[10px] font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
