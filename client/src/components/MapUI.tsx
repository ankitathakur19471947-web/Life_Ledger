import { MapPin, Navigation } from "lucide-react";
import { motion } from "framer-motion";

export function MapPlaceholder() {
  return (
    <div className="absolute inset-0 bg-[#E8EAED] bg-grid-pattern overflow-hidden rounded-b-3xl md:rounded-3xl z-0">
      {/* Decorative map elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100,200 Q150,250 400,100 T900,300" stroke="#0A66C2" strokeWidth="8" fill="none" />
          <path d="M0,500 Q300,450 600,600 T1200,400" stroke="#E2E8F0" strokeWidth="12" fill="none" />
        </svg>
      </div>

      {/* User Location Pin */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping" />
          <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-xl shadow-primary/40 border-4 border-white relative z-10">
            <MapPin className="w-5 h-5" />
          </div>
        </div>
      </motion.div>

      {/* Mock Ambulances */}
      <motion.div 
        className="absolute top-1/3 left-1/4"
        animate={{ y: [0, -10, 0], x: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="px-3 py-1.5 bg-white text-xs font-bold rounded-full shadow-lg border border-border flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          3 min
        </div>
      </motion.div>

      <motion.div 
        className="absolute bottom-1/4 right-1/4"
        animate={{ y: [0, 15, 0], x: [0, -5, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div className="px-3 py-1.5 bg-white text-xs font-bold rounded-full shadow-lg border border-border flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          5 min
        </div>
      </motion.div>
    </div>
  );
}
