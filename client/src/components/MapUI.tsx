import { MapPin, Navigation } from "lucide-react";
import { motion } from "framer-motion";

// Simple ambulance SVG icon
function AmbulanceIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 28" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="1" y="5" width="38" height="18" rx="3" fill="white" stroke="#e2e8f0" strokeWidth="1.5" />
      <rect x="1" y="5" width="18" height="18" rx="3" fill="#EFF6FF" />
      <path d="M10 10v8M6 14h8" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="19" y="5" width="20" height="18" rx="2" fill="white" />
      <rect x="22" y="9" width="14" height="7" rx="1" fill="#BFDBFE" />
      <circle cx="10" cy="25" r="3" fill="#374151" />
      <circle cx="32" cy="25" r="3" fill="#374151" />
      <rect x="37" y="8" width="10" height="12" rx="2" fill="#EF4444" />
      <path d="M42 10v8M39 14h6" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// Animated moving ambulances map
export function AnimatedMap() {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "#E8EDF3" }}>
      {/* Grid-like map pattern */}
      <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#CBD5E1" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {/* Roads */}
        <path d="M0,140 Q200,120 400,140 T800,130" stroke="#C4CBD8" strokeWidth="14" fill="none" />
        <path d="M0,140 Q200,120 400,140 T800,130" stroke="white" strokeWidth="10" fill="none" />
        <path d="M0,140 Q200,120 400,140 T800,130" stroke="#E2E8F0" strokeWidth="8" fill="none" strokeDasharray="16 8" />

        <path d="M160,0 Q140,100 160,200 T180,400" stroke="#C4CBD8" strokeWidth="14" fill="none" />
        <path d="M160,0 Q140,100 160,200 T180,400" stroke="white" strokeWidth="10" fill="none" />

        <path d="M0,70 L800,70" stroke="white" strokeWidth="8" fill="none" />
        <path d="M0,200 L800,200" stroke="white" strokeWidth="6" fill="none" />
        <path d="M280,0 L280,300" stroke="white" strokeWidth="8" fill="none" />
      </svg>

      {/* User / patient location pin (center) */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.5 }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/30 rounded-full animate-ping" />
          <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-xl border-4 border-white relative z-10">
            <MapPin className="w-5 h-5" />
          </div>
        </div>
        <span className="mt-1 bg-white text-blue-700 text-[10px] font-black px-2 py-0.5 rounded-full shadow-md border border-blue-100">
          You
        </span>
      </motion.div>

      {/* Moving Ambulance 1 — approaching from top-left */}
      <motion.div
        className="absolute z-20"
        initial={{ x: "5%", y: "15%" }}
        animate={{ x: ["5%", "30%", "45%"], y: ["15%", "40%", "50%"] }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
      >
        <div className="flex flex-col items-center">
          <div className="bg-white rounded-xl shadow-lg px-2 py-1 text-[10px] font-bold text-green-700 border border-green-200 mb-1 whitespace-nowrap">
            ⚡ 3 min
          </div>
          <div className="bg-blue-600 rounded-xl px-2 py-1.5 shadow-xl">
            <AmbulanceIcon className="w-12 h-7" />
          </div>
        </div>
      </motion.div>

      {/* Moving Ambulance 2 — from right */}
      <motion.div
        className="absolute z-20"
        initial={{ x: "75%", y: "25%" }}
        animate={{ x: ["75%", "65%", "55%"], y: ["25%", "38%", "50%"] }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", ease: "linear", delay: 2 }}
      >
        <div className="flex flex-col items-center">
          <div className="bg-white rounded-xl shadow-lg px-2 py-1 text-[10px] font-bold text-orange-600 border border-orange-200 mb-1 whitespace-nowrap">
            🚑 5 min
          </div>
          <div className="bg-red-500 rounded-xl px-2 py-1.5 shadow-xl">
            <AmbulanceIcon className="w-12 h-7" />
          </div>
        </div>
      </motion.div>

      {/* Moving Ambulance 3 — bottom */}
      <motion.div
        className="absolute z-20"
        initial={{ x: "55%", y: "78%" }}
        animate={{ x: ["55%", "52%", "50%"], y: ["78%", "65%", "55%"] }}
        transition={{ duration: 18, repeat: Infinity, repeatType: "reverse", ease: "linear", delay: 4 }}
      >
        <div className="flex flex-col items-center">
          <div className="bg-white rounded-xl shadow-lg px-2 py-1 text-[10px] font-bold text-blue-600 border border-blue-200 mb-1 whitespace-nowrap">
            🏥 7 min
          </div>
          <div className="bg-green-600 rounded-xl px-2 py-1.5 shadow-xl">
            <AmbulanceIcon className="w-12 h-7" />
          </div>
        </div>
      </motion.div>

      {/* Hospital markers */}
      <motion.div
        className="absolute z-10"
        style={{ left: "15%", top: "65%" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="bg-white border-2 border-red-300 rounded-xl px-2 py-1 shadow-md text-[10px] font-bold text-red-600 flex items-center gap-1">
          🏥 Lilavati
        </div>
      </motion.div>
      <motion.div
        className="absolute z-10"
        style={{ right: "12%", bottom: "28%" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <div className="bg-white border-2 border-red-300 rounded-xl px-2 py-1 shadow-md text-[10px] font-bold text-red-600 flex items-center gap-1">
          🏥 Apollo
        </div>
      </motion.div>

      {/* Subtle "Live tracking" badge */}
      <div className="absolute top-3 right-3 z-30 bg-green-600 text-white text-[10px] font-black px-2 py-1 rounded-full flex items-center gap-1 shadow-lg">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        LIVE
      </div>
    </div>
  );
}

// Old MapPlaceholder kept for compatibility
export function MapPlaceholder() {
  return <AnimatedMap />;
}
