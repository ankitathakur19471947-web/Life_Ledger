import { useParams } from "wouter";
import { AppLayout } from "@/components/AppLayout";
import { useBooking, useUpdateBooking } from "@/hooks/use-bookings";
import { AnimatedMap } from "@/components/MapUI";
import {
  Loader2, Phone, ShieldAlert, Navigation, User, Stethoscope,
  Star, Award, BadgeCheck, Clock, MapPin, ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";

const AMBULANCE_BG: Record<string, string> = {
  Basic:    "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop&q=80",
  ICU:      "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=600&auto=format&fit=crop&q=80",
  Cardiac:  "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&auto=format&fit=crop&q=80",
  Neonatal: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&auto=format&fit=crop&q=80",
};

export default function ActiveBooking() {
  const { id } = useParams();
  const { data: booking, isLoading } = useBooking(Number(id));
  const updateBooking = useUpdateBooking();
  const [expanded, setExpanded] = useState(false);

  const driverInfo = {
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    rating: 4.9,
    experience: "8 years",
    vehicle: "Mercedes Sprinter ICU",
    license: "Verified",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
  };

  const doctorInfo = {
    name: "Dr. Priya Sharma",
    specialty: "Emergency Medicine",
    experience: "12 years",
    qualifications: "MD, FCPS",
    phone: "+91 98765 98765",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&auto=format&fit=crop&q=80",
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="h-full flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      </AppLayout>
    );
  }

  if (!booking) {
    return (
      <AppLayout>
        <div className="p-8 text-center text-gray-500">Booking not found</div>
      </AppLayout>
    );
  }

  const cancelBooking = () => {
    if (confirm("Are you sure you want to cancel this emergency booking?")) {
      updateBooking.mutate({ id: booking.id, status: "cancelled" });
    }
  };

  const ambBg = AMBULANCE_BG[booking.ambulanceType] || AMBULANCE_BG.Basic;

  return (
    <AppLayout>
      <div className="relative h-full flex flex-col">

        {/* ── LIVE MAP with animated ambulance ── */}
        <div className="absolute inset-0 z-0">
          <AnimatedMap />
        </div>

        {/* ── LIVE STATUS CHIP ── */}
        <div className="relative z-10 p-4 pt-2">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 p-4 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center shrink-0">
              <Navigation className="w-6 h-6 text-blue-600 animate-pulse" />
            </div>
            <div className="flex-1">
              <h3 className="font-black text-base leading-tight">
                {booking.status === "pending" ? "🔄 Finding Ambulance..." :
                 booking.status === "active" ? "🚑 Ambulance Arriving!" :
                 booking.status === "completed" ? "✅ Trip Completed" : "❌ Cancelled"}
              </h3>
              <p className="text-sm font-bold text-blue-600">ETA: ~5 minutes</p>
            </div>
            <div className="flex items-center gap-1 bg-green-100 px-3 py-1.5 rounded-full">
              <Clock className="w-3.5 h-3.5 text-green-700" />
              <span className="text-xs font-black text-green-700">LIVE</span>
            </div>
          </motion.div>
        </div>

        {/* ── BOTTOM SHEET ── */}
        <motion.div
          initial={{ y: 200 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute bottom-0 left-0 right-0 z-20 bg-white rounded-t-3xl shadow-[0_-10px_60px_rgba(0,0,0,0.15)]"
        >
          {/* Drag handle */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="w-full flex flex-col items-center pt-3 pb-2"
          >
            <div className="w-10 h-1 bg-gray-200 rounded-full" />
            <ChevronDown className={`w-5 h-5 text-gray-400 mt-1 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>

          <div className={`overflow-y-auto transition-all ${expanded ? "max-h-[70vh]" : "max-h-64"} px-5 pb-6`}>

            {/* Ambulance type with image */}
            <div className="relative rounded-2xl overflow-hidden mb-4 h-20">
              <img src={ambBg} alt={booking.ambulanceType} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-between px-4">
                <div className="text-white">
                  <p className="font-black text-lg">{booking.ambulanceType} Ambulance</p>
                  <p className="text-xs text-white/70">{booking.equipment?.join(", ") || "Standard Equipment"}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-black ${
                  booking.status === "cancelled" ? "bg-red-500 text-white" : "bg-green-500 text-white"
                }`}>
                  {booking.status === "pending" ? "Matching" :
                   booking.status === "active" ? "On Way" :
                   booking.status}
                </div>
              </div>
            </div>

            {/* Route info */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-4 space-y-3">
              <div className="flex gap-3 items-start">
                <div className="w-4 h-4 rounded-full bg-blue-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase">Pickup</p>
                  <p className="font-semibold text-gray-800 text-sm">{booking.pickupAddress}</p>
                </div>
              </div>
              <div className="w-px h-4 bg-gray-300 ml-2" />
              <div className="flex gap-3 items-start">
                <div className="w-4 h-4 rounded-full bg-red-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase">Destination</p>
                  <p className="font-semibold text-gray-800 text-sm">{booking.dropoffAddress}</p>
                </div>
              </div>
            </div>

            {/* Driver card */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-2xl border-2 border-blue-200 mb-3">
              <p className="text-xs font-black text-blue-700 uppercase mb-3">Your Driver</p>
              <div className="flex items-center gap-3">
                <img src={driverInfo.img} alt={driverInfo.name} className="w-14 h-14 rounded-full object-cover border-2 border-blue-200" />
                <div className="flex-1">
                  <p className="font-black text-gray-900">{driverInfo.name}</p>
                  <p className="text-xs text-gray-500">{driverInfo.experience} experience</p>
                  <p className="text-xs text-gray-500">🚑 {driverInfo.vehicle}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-black text-sm">{driverInfo.rating}</span>
                  </div>
                  <p className="text-xs text-green-600 font-bold flex items-center gap-1 mt-0.5">
                    <BadgeCheck className="w-3 h-3" /> {driverInfo.license}
                  </p>
                </div>
              </div>
            </div>

            {/* Doctor card */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-2xl border-2 border-green-200 mb-4">
              <p className="text-xs font-black text-green-700 uppercase mb-3">Medical Staff</p>
              <div className="flex items-center gap-3">
                <img src={doctorInfo.img} alt={doctorInfo.name} className="w-14 h-14 rounded-full object-cover border-2 border-green-200" />
                <div className="flex-1">
                  <p className="font-black text-gray-900">{doctorInfo.name}</p>
                  <p className="text-xs text-green-700 font-semibold">{doctorInfo.specialty}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                    <Award className="w-3 h-3" /> {doctorInfo.qualifications} · {doctorInfo.experience}
                  </p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-3">
              <a href={`tel:${driverInfo.phone}`}>
                <Button className="w-full h-12 rounded-xl bg-green-600 hover:bg-green-700 font-bold">
                  <Phone className="w-4 h-4 mr-2" /> Driver
                </Button>
              </a>
              <a href={`tel:${doctorInfo.phone}`}>
                <Button className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold">
                  <Stethoscope className="w-4 h-4 mr-2" /> Doctor
                </Button>
              </a>
            </div>

            {booking.status !== "cancelled" && (
              <Button
                variant="outline"
                className="w-full h-12 rounded-xl mt-3 border-2 border-red-200 text-red-600 hover:bg-red-50 font-bold"
                onClick={cancelBooking}
                disabled={updateBooking.isPending}
                data-testid="button-cancel-booking"
              >
                {updateBooking.isPending ? <Loader2 className="animate-spin w-4 h-4" /> : (
                  <><ShieldAlert className="w-4 h-4 mr-2" /> Cancel Booking</>
                )}
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
