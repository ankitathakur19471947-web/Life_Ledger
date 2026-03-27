import { AppLayout } from "@/components/AppLayout";
import { useBookings, useUpdateBooking } from "@/hooks/use-bookings";
import { Loader2, Activity, Ambulance, Clock, Users, CheckCircle, XCircle, AlertCircle, TrendingUp, Shield, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const STATUS_CONFIG: Record<string, { color: string; label: string; dot: string }> = {
  pending:   { color: "bg-yellow-100 text-yellow-700 border-yellow-200", label: "Pending",   dot: "bg-yellow-500" },
  active:    { color: "bg-blue-100 text-blue-700 border-blue-200",       label: "Active",    dot: "bg-blue-500 animate-pulse" },
  completed: { color: "bg-green-100 text-green-700 border-green-200",    label: "Completed", dot: "bg-green-500" },
  cancelled: { color: "bg-red-100 text-red-700 border-red-200",          label: "Cancelled", dot: "bg-red-500" },
};

const AMBULANCE_IMAGES: Record<string, string> = {
  Basic:    "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=80&auto=format&fit=crop&q=80",
  ICU:      "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=80&auto=format&fit=crop&q=80",
  Cardiac:  "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=80&auto=format&fit=crop&q=80",
  Neonatal: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=80&auto=format&fit=crop&q=80",
};

export default function Admin() {
  const { data: bookings, isLoading } = useBookings();
  const updateBooking = useUpdateBooking();

  const handleStatusChange = (id: number, status: string) => {
    updateBooking.mutate({ id, status });
  };

  const counts = {
    total:     bookings?.length ?? 0,
    pending:   bookings?.filter(b => b.status === "pending").length ?? 0,
    active:    bookings?.filter(b => b.status === "active").length ?? 0,
    completed: bookings?.filter(b => b.status === "completed").length ?? 0,
  };

  return (
    <AppLayout>
      <div className="flex flex-col min-h-full">

        {/* ── HERO HEADER ── */}
        <div className="relative h-44 shrink-0">
          <img
            src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800&auto=format&fit=crop&q=80"
            alt="Dispatch Control"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-blue-900/90" />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-xl">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black">Dispatch Control Center</h1>
                <p className="text-blue-200 text-xs">LifeLine Admin Dashboard</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── STATS DASHBOARD ── */}
        <div className="mx-4 -mt-4 relative z-10">
          <div className="bg-white rounded-3xl shadow-xl p-4 grid grid-cols-4 gap-2">
            {[
              { label: "Total", value: counts.total, icon: Activity, color: "text-gray-600" },
              { label: "Pending", value: counts.pending, icon: AlertCircle, color: "text-yellow-500" },
              { label: "Active", value: counts.active, icon: Ambulance, color: "text-blue-600" },
              { label: "Done", value: counts.completed, icon: CheckCircle, color: "text-green-600" },
            ].map((s, i) => (
              <div key={i} className="text-center py-1">
                <s.icon className={`w-5 h-5 mx-auto mb-1 ${s.color}`} />
                <p className={`font-black text-2xl ${s.color}`}>{s.value}</p>
                <p className="text-[10px] text-gray-400 font-semibold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── FLEET STATUS ── */}
        <div className="px-4 mt-5">
          <h3 className="font-black text-base text-gray-800 mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600" /> Fleet Status
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {[
              { type: "Basic", count: 8, available: 5, color: "from-green-500 to-teal-600" },
              { type: "ICU", count: 4, available: 2, color: "from-blue-600 to-blue-800" },
              { type: "Cardiac", count: 3, available: 1, color: "from-red-500 to-red-700" },
              { type: "Neonatal", count: 2, available: 1, color: "from-pink-500 to-purple-600" },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.07 }}
                className="relative shrink-0 w-36 rounded-2xl overflow-hidden shadow-lg"
              >
                <img src={AMBULANCE_IMAGES[f.type]} alt={f.type} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                <div className={`absolute inset-0 bg-gradient-to-t ${f.color} opacity-75`} />
                <div className="relative p-3 text-white" style={{ minHeight: "90px" }}>
                  <p className="font-black text-sm">{f.type}</p>
                  <p className="text-xs text-white/70">Total: {f.count}</p>
                  <div className="mt-2 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                    <span className="text-xs font-bold">{f.available} free</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── LIVE BOOKINGS ── */}
        <div className="px-4 mt-5 pb-6">
          <h3 className="font-black text-base text-gray-800 mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" /> Live Bookings
          </h3>

          {isLoading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="animate-spin text-blue-600 w-8 h-8" />
            </div>
          ) : (
            <div className="space-y-4">
              {bookings?.map((booking, idx) => {
                const cfg = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;
                const ambImg = AMBULANCE_IMAGES[booking.ambulanceType] || AMBULANCE_IMAGES.Basic;
                return (
                  <motion.div
                    key={booking.id}
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white rounded-3xl shadow-md overflow-hidden"
                  >
                    {/* Card image strip */}
                    <div className="relative h-16 overflow-hidden">
                      <img src={ambImg} alt={booking.ambulanceType} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-between px-5">
                        <div className="text-white">
                          <p className="font-black text-sm">Booking #{booking.id}</p>
                          <p className="text-xs text-white/70">{new Date(booking.createdAt!).toLocaleString()}</p>
                        </div>
                        <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${cfg.color}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                          {cfg.label}
                        </span>
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                        <div>
                          <p className="text-[10px] text-gray-400 font-black uppercase">Ambulance Type</p>
                          <p className="font-bold text-gray-800">{booking.ambulanceType}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 font-black uppercase">Condition</p>
                          <p className="font-medium text-gray-700 truncate">{booking.patientCondition || "N/A"}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 font-black uppercase flex items-center gap-1">
                            <MapPin className="w-2.5 h-2.5" /> Pickup
                          </p>
                          <p className="font-medium text-gray-700 text-xs truncate">{booking.pickupAddress}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 font-black uppercase">Drop</p>
                          <p className="font-medium text-gray-700 text-xs truncate">{booking.dropoffAddress}</p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-3 border-t border-gray-100">
                        {booking.status === "pending" && (
                          <Button
                            size="sm"
                            className="flex-1 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold"
                            onClick={() => handleStatusChange(booking.id, "active")}
                            data-testid={`button-dispatch-${booking.id}`}
                          >
                            <Ambulance className="w-4 h-4 mr-1" /> Dispatch
                          </Button>
                        )}
                        {booking.status === "active" && (
                          <Button
                            size="sm"
                            className="flex-1 rounded-xl bg-green-600 hover:bg-green-700 font-bold"
                            onClick={() => handleStatusChange(booking.id, "completed")}
                            data-testid={`button-complete-${booking.id}`}
                          >
                            <CheckCircle className="w-4 h-4 mr-1" /> Mark Done
                          </Button>
                        )}
                        <a href="tel:102" className="flex-1">
                          <Button size="sm" variant="outline" className="w-full rounded-xl border-green-200 text-green-700 hover:bg-green-50 font-bold">
                            <Phone className="w-4 h-4 mr-1" /> Call
                          </Button>
                        </a>
                        {(booking.status === "pending" || booking.status === "active") && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="rounded-xl text-red-500 hover:bg-red-50 font-bold"
                            onClick={() => handleStatusChange(booking.id, "cancelled")}
                            data-testid={`button-cancel-${booking.id}`}
                          >
                            <XCircle className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {bookings?.length === 0 && (
                <div className="text-center py-16">
                  <Ambulance className="w-16 h-16 mx-auto text-gray-200 mb-4" />
                  <p className="text-gray-400 font-semibold">No active bookings</p>
                  <p className="text-gray-300 text-sm">New emergency requests will appear here</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
