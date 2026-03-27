import { useAuth } from "@/hooks/use-auth";
import { AppLayout } from "@/components/AppLayout";
import { AnimatedMap } from "@/components/MapUI";
import { Button } from "@/components/ui/button";
import {
  AlertCircle, CalendarClock, Phone, Star, Clock, Shield, Stethoscope,
  HeartPulse, ChevronRight, Ambulance, MapPin, Zap, Activity
} from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

const FACILITIES = [
  {
    title: "ICU Ambulance",
    desc: "Full ICU setup on wheels",
    img: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=400&auto=format&fit=crop&q=80",
    badge: "Advanced",
    color: "from-blue-600 to-blue-800",
  },
  {
    title: "Cardiac Care",
    desc: "ECG & defibrillator equipped",
    img: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&auto=format&fit=crop&q=80",
    badge: "Specialist",
    color: "from-red-500 to-red-700",
  },
  {
    title: "Neonatal Unit",
    desc: "Safe transport for newborns",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&auto=format&fit=crop&q=80",
    badge: "Baby Care",
    color: "from-pink-500 to-purple-700",
  },
  {
    title: "Basic Support",
    desc: "Quick response for all needs",
    img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&auto=format&fit=crop&q=80",
    badge: "Fast",
    color: "from-green-500 to-teal-700",
  },
];

const SCHEMES = [
  {
    title: "Pradhan Mantri Suraksha Scheme",
    desc: "Govt subsidized ambulance for BPL families — FREE transport to govt hospitals.",
    color: "from-orange-400 to-red-500",
    icon: Shield,
    tag: "GOVT SCHEME",
  },
  {
    title: "Senior Citizen Priority",
    desc: "60+ patients get priority dispatch and dedicated trained crew with wheelchair.",
    color: "from-blue-500 to-indigo-600",
    icon: Star,
    tag: "PRIORITY",
  },
  {
    title: "Cashless Insurance",
    desc: "Claim directly via TPA — we accept all major health insurance policies.",
    color: "from-green-500 to-emerald-600",
    icon: HeartPulse,
    tag: "INSURANCE",
  },
];

export default function Home() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <AppLayout>
      <div className="flex flex-col min-h-full">

        {/* ── HERO MAP SECTION ── */}
        <div className="relative h-72 shrink-0">
          <AnimatedMap />
          {/* Greeting overlay */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-4 left-4 right-4 z-20"
          >
            <div className="bg-white/90 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 font-medium">Good day 👋</p>
                <h2 className="font-black text-lg text-gray-900">{user?.firstName || "Welcome"}!</h2>
              </div>
              <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold text-green-700">3 nearby</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── MAIN BOOKING CARD ── */}
        <div className="relative -mt-6 z-10 mx-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="bg-white rounded-3xl shadow-2xl p-5"
          >
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
            <p className="text-center text-xs text-gray-400 font-semibold uppercase mb-3">Quick Actions</p>

            {/* Emergency button */}
            <Button
              size="lg"
              className="w-full h-16 text-xl rounded-2xl bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white shadow-2xl shadow-red-500/40 emergency-pulse border-2 border-red-400/30 font-black"
              onClick={() => setLocation("/book")}
              data-testid="button-emergency-book"
            >
              <AlertCircle className="w-7 h-7 mr-3" />
              Emergency Book Now
            </Button>

            {/* Secondary actions */}
            <div className="grid grid-cols-2 gap-3 mt-3">
              <Button
                variant="outline"
                className="h-14 rounded-xl font-bold border-2 border-blue-200 text-blue-700 bg-blue-50 hover:bg-blue-100"
                onClick={() => setLocation("/book")}
                data-testid="button-schedule"
              >
                <CalendarClock className="w-5 h-5 mr-2" />
                Schedule
              </Button>
              <a href="tel:102" className="block">
                <Button
                  variant="outline"
                  className="w-full h-14 rounded-xl font-bold border-2 border-green-200 text-green-700 bg-green-50 hover:bg-green-100"
                  data-testid="button-call-help"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call 102
                </Button>
              </a>
            </div>
          </motion.div>
        </div>

        {/* ── AMBULANCE FACILITIES ── */}
        <div className="px-4 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-black text-lg text-gray-900">Our Fleet</h3>
            <button onClick={() => setLocation("/book")} className="text-blue-600 text-sm font-semibold flex items-center gap-1">
              Book Now <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 snap-x">
            {FACILITIES.map((f, i) => (
              <motion.div
                key={i}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setLocation("/book")}
                className="relative shrink-0 w-44 h-56 rounded-2xl overflow-hidden shadow-lg cursor-pointer snap-start hover:scale-105 transition-transform"
              >
                <img src={f.img} alt={f.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className={`absolute inset-0 bg-gradient-to-t ${f.color} opacity-70`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="text-xs font-black text-white bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full">{f.badge}</span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="font-bold text-sm leading-tight">{f.title}</h4>
                  <p className="text-xs text-white/80 mt-0.5">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── SCHEMES & OFFERS POSTER ── */}
        <div className="px-4 mt-6">
          <h3 className="font-black text-lg text-gray-900 mb-3">Schemes & Benefits</h3>
          <div className="space-y-3">
            {SCHEMES.map((s, i) => (
              <motion.div
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                className={`relative rounded-2xl p-4 text-white overflow-hidden shadow-lg`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${s.color}`} />
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-xs font-black bg-white/20 px-2 py-0.5 rounded-full">{s.tag}</span>
                      <h4 className="font-black text-base mt-2 leading-tight">{s.title}</h4>
                      <p className="text-sm text-white/85 mt-1 leading-snug">{s.desc}</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <s.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── PROMO BANNER ── */}
        <div className="px-4 mt-6 mb-4">
          <div className="relative rounded-3xl overflow-hidden shadow-xl h-36">
            <img
              src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800&auto=format&fit=crop&q=80"
              alt="Medical Team"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-800/90 to-transparent" />
            <div className="absolute inset-0 flex items-center px-6">
              <div className="text-white">
                <p className="text-xs font-bold text-blue-200 uppercase">Limited Time</p>
                <h4 className="font-black text-lg">First Ride FREE</h4>
                <p className="text-sm text-white/80">New users get 1 free basic transport</p>
                <Button
                  size="sm"
                  className="mt-2 bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs h-8 px-4 rounded-full"
                  onClick={() => setLocation("/book")}
                >
                  Claim Now <ChevronRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* ── QUICK STATS ── */}
        <div className="px-4 mt-2 mb-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Zap, label: "Avg ETA", value: "8 min", color: "text-orange-500 bg-orange-50 border-orange-200" },
              { icon: Activity, label: "Live Trips", value: "42", color: "text-blue-500 bg-blue-50 border-blue-200" },
              { icon: Ambulance, label: "Fleet Size", value: "500+", color: "text-green-600 bg-green-50 border-green-200" },
            ].map((s, i) => (
              <div key={i} className={`p-3 rounded-2xl border-2 text-center ${s.color}`}>
                <s.icon className="w-6 h-6 mx-auto mb-1" />
                <p className="font-black text-lg">{s.value}</p>
                <p className="text-xs font-medium text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
