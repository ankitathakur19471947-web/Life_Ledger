import { AppLayout } from "@/components/AppLayout";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  User, Phone, Mail, MapPin, Shield, Star, Clock, Activity,
  Heart, FileText, Bell, ChevronRight, LogOut, Award, Stethoscope, Ambulance
} from "lucide-react";

const MENU_ITEMS = [
  { icon: Heart, label: "My Health Records", sub: "Blood type, allergies, conditions", color: "text-red-500 bg-red-50" },
  { icon: Clock, label: "Booking History", sub: "Past rides and reports", color: "text-blue-500 bg-blue-50" },
  { icon: Bell, label: "Notifications", sub: "Alerts and updates", color: "text-orange-500 bg-orange-50" },
  { icon: FileText, label: "Insurance Details", sub: "TPA, policy info", color: "text-green-500 bg-green-50" },
  { icon: Shield, label: "Emergency Contacts", sub: "2 contacts saved", color: "text-purple-500 bg-purple-50" },
];

const NEARBY_HOSPITALS = [
  { name: "Lilavati Hospital", distance: "1.2 km", beds: "Available", rating: 4.8, specialty: "Multi-Specialty", img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=200&auto=format&fit=crop&q=80" },
  { name: "Fortis Hospital", distance: "2.5 km", beds: "Available", rating: 4.7, specialty: "Cardiac Center", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=200&auto=format&fit=crop&q=80" },
  { name: "Apollo Hospital", distance: "4.1 km", beds: "Limited", rating: 4.9, specialty: "Super-Specialty", img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=200&auto=format&fit=crop&q=80" },
];

const DOCTORS = [
  { name: "Dr. Priya Sharma", specialty: "Emergency Medicine", rating: 4.9, exp: "12 yrs", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&auto=format&fit=crop&q=80", available: true },
  { name: "Dr. Rajesh Mehta", specialty: "Cardiologist", rating: 4.8, exp: "15 yrs", img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=100&auto=format&fit=crop&q=80", available: true },
  { name: "Dr. Anita Nair", specialty: "Neonatal Specialist", rating: 5.0, exp: "10 yrs", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&auto=format&fit=crop&q=80", available: false },
];

export default function Profile() {
  const { user, logout } = useAuth();

  return (
    <AppLayout>
      <div className="flex flex-col min-h-full">

        {/* ── HERO HEADER ── */}
        <div className="relative h-52 shrink-0">
          <img
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80"
            alt="Hospital"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 via-blue-800/70 to-blue-900/90" />

          <div className="absolute bottom-0 left-0 right-0 px-5 pb-6">
            <div className="flex items-end gap-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl border-4 border-white shadow-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-500 border-2 border-white" />
              </div>
              <div className="flex-1 text-white pb-1">
                <h2 className="text-xl font-black">{user?.firstName} {user?.lastName}</h2>
                <p className="text-blue-200 text-sm flex items-center gap-1">
                  <Mail className="w-3 h-3" /> {user?.email}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full font-semibold">LifeLine Member</span>
                  <span className="text-xs bg-green-500/30 backdrop-blur-sm px-2 py-0.5 rounded-full font-semibold text-green-200">Verified ✓</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── QUICK STATS ── */}
        <div className="mx-4 -mt-4 relative z-10">
          <div className="bg-white rounded-3xl shadow-xl p-4 grid grid-cols-3 gap-2">
            {[
              { icon: Ambulance, label: "Bookings", value: "7", color: "text-blue-600" },
              { icon: Award, label: "LifePoints", value: "240", color: "text-orange-500" },
              { icon: Star, label: "Rating", value: "4.9", color: "text-amber-500" },
            ].map((s, i) => (
              <div key={i} className="text-center py-2">
                <s.icon className={`w-6 h-6 mx-auto mb-1 ${s.color}`} />
                <p className={`font-black text-xl ${s.color}`}>{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── HEALTH CARD ── */}
        <div className="px-4 mt-5">
          <div className="relative rounded-3xl overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-indigo-800" />
            <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
            <div className="relative p-5 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-black text-lg">Health Card</p>
                  <p className="text-xs text-blue-200">Emergency information</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-white/10 rounded-xl p-2">
                  <p className="text-xs text-blue-200">Blood Type</p>
                  <p className="font-black text-lg">O+</p>
                </div>
                <div className="bg-white/10 rounded-xl p-2">
                  <p className="text-xs text-blue-200">Allergies</p>
                  <p className="font-black text-sm">None</p>
                </div>
                <div className="bg-white/10 rounded-xl p-2">
                  <p className="text-xs text-blue-200">Condition</p>
                  <p className="font-black text-sm">Healthy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── MENU ITEMS ── */}
        <div className="px-4 mt-5">
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden divide-y divide-gray-50">
            {MENU_ITEMS.map((item, i) => (
              <motion.button
                key={i}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors text-left"
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-800 text-sm">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.sub}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* ── NEARBY HOSPITALS ── */}
        <div className="px-4 mt-6">
          <h3 className="font-black text-lg text-gray-900 mb-3 flex items-center gap-2">
            <Activity className="w-5 h-5 text-red-500" /> Nearby Hospitals
          </h3>
          <div className="space-y-3">
            {NEARBY_HOSPITALS.map((h, i) => (
              <motion.div
                key={i}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl shadow-md p-4 flex gap-4 items-center"
              >
                <img src={h.img} alt={h.name} className="w-16 h-16 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 text-sm">{h.name}</h4>
                  <p className="text-xs text-blue-600 font-semibold">{h.specialty}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {h.distance}</span>
                    <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {h.rating}</span>
                  </div>
                </div>
                <div className={`text-xs font-bold px-2 py-1 rounded-full ${h.beds === "Available" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                  {h.beds}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── DOCTORS ON CALL ── */}
        <div className="px-4 mt-6">
          <h3 className="font-black text-lg text-gray-900 mb-3 flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-blue-500" /> Doctors On Call
          </h3>
          <div className="space-y-3">
            {DOCTORS.map((d, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-4">
                <img src={d.img} alt={d.name} className="w-14 h-14 rounded-full object-cover border-2 border-blue-100" />
                <div className="flex-1">
                  <p className="font-bold text-gray-900 text-sm">{d.name}</p>
                  <p className="text-xs text-blue-600">{d.specialty}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {d.rating}</span>
                    <span>{d.exp} experience</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-xs font-bold px-2 py-1 rounded-full mb-2 ${d.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                    {d.available ? "Available" : "Busy"}
                  </div>
                  {d.available && (
                    <a href="tel:102">
                      <Button size="sm" className="h-7 text-xs px-3 rounded-full bg-blue-600 hover:bg-blue-700">
                        <Phone className="w-3 h-3 mr-1" /> Call
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── LOGOUT ── */}
        <div className="px-4 mt-6 mb-6">
          <Button
            variant="outline"
            className="w-full h-12 rounded-2xl border-2 border-red-200 text-red-600 hover:bg-red-50 font-bold"
            onClick={() => logout()}
          >
            <LogOut className="w-4 h-4 mr-2" /> Sign Out
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
