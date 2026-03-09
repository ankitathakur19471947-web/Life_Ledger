import { useAuth } from "@/hooks/use-auth";
import { AppLayout } from "@/components/AppLayout";
import { MapPlaceholder } from "@/components/MapUI";
import { Button } from "@/components/ui/button";
import { AlertCircle, CalendarClock, Phone } from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <AppLayout>
      <div className="relative h-full flex flex-col">
        {/* Full screen map background */}
        <div className="absolute inset-0 z-0">
          <MapPlaceholder />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col h-full justify-between pointer-events-none">
          {/* Top greeting */}
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="p-6 pointer-events-auto"
          >
            <div className="glass-panel p-4 rounded-2xl inline-block">
              <h2 className="font-bold text-lg">Hello, {user?.firstName || "User"}</h2>
              <p className="text-sm text-muted-foreground">Hope you are safe today.</p>
            </div>
          </motion.div>

          {/* Bottom Actions Drawer */}
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 pb-8 pointer-events-auto flex flex-col gap-4"
          >
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-2" />
            
            <h3 className="text-2xl font-extrabold text-center mb-2">Need an Ambulance?</h3>

            <Button 
              size="lg"
              className="w-full h-16 text-lg rounded-2xl bg-destructive hover:bg-destructive/90 text-white shadow-xl shadow-destructive/30 emergency-pulse border-2 border-destructive/50"
              onClick={() => setLocation("/book")}
            >
              <AlertCircle className="w-6 h-6 mr-2" />
              Emergency Book Now
            </Button>

            <div className="grid grid-cols-2 gap-3 mt-2">
              <Button 
                variant="outline" 
                className="h-14 rounded-xl font-semibold border-2 hover:bg-slate-50"
                onClick={() => setLocation("/book")}
              >
                <CalendarClock className="w-5 h-5 mr-2 text-primary" />
                Schedule
              </Button>
              <Button 
                variant="outline" 
                className="h-14 rounded-xl font-semibold border-2 hover:bg-slate-50"
              >
                <Phone className="w-5 h-5 mr-2 text-green-600" />
                Call Help
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
