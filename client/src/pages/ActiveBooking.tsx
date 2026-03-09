import { useParams } from "wouter";
import { AppLayout } from "@/components/AppLayout";
import { useBooking, useUpdateBooking } from "@/hooks/use-bookings";
import { MapPlaceholder } from "@/components/MapUI";
import { Loader2, Phone, ShieldAlert, Navigation, User, Stethoscope, Star, Award, Clock, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ActiveBooking() {
  const { id } = useParams();
  const { data: booking, isLoading } = useBooking(Number(id));
  const updateBooking = useUpdateBooking();

  // Mock driver and doctor data
  const driverInfo = {
    name: "Rajesh Kumar",
    phone: "+91 98765 43210",
    rating: 4.9,
    experience: "8 years",
    vehicle: "Mercedes Sprinter",
    license: "Verified ✓"
  };

  const doctorInfo = {
    name: "Dr. Priya Sharma",
    specialty: "Emergency Medicine",
    experience: "12 years",
    qualifications: "MD, FCPS",
    phone: "+91 98765 98765"
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="h-full flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  if (!booking) {
    return (
      <AppLayout>
        <div className="p-8 text-center">Booking not found</div>
      </AppLayout>
    );
  }

  const cancelBooking = () => {
    if (confirm("Are you sure you want to cancel this emergency booking?")) {
      updateBooking.mutate({ id: booking.id, status: "cancelled" });
    }
  };

  return (
    <AppLayout>
      <div className="relative h-full flex flex-col">
        <div className="absolute inset-0 z-0">
          <MapPlaceholder />
        </div>

        {/* Live Status Overlay */}
        <div className="relative z-10 flex flex-col h-full justify-between pointer-events-none">
          <div className="p-4 pointer-events-auto">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-border p-4 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Navigation className="w-6 h-6 text-primary animate-pulse" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg leading-tight">
                  {booking.status === "pending" ? "Finding Ambulance..." : "Ambulance Arriving"}
                </h3>
                <p className="text-sm font-medium text-primary">ETA: 5 mins</p>
              </div>
            </div>
          </div>

          {/* Details Card */}
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] overflow-y-auto max-h-[70vh] p-6 pointer-events-auto space-y-6"
          >
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto" />
            
            {/* Ambulance & Status */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xl text-primary">{booking.ambulanceType} Ambulance</h4>
                  <p className="text-sm text-muted-foreground">{booking.equipment?.join(", ") || "Standard Equipment"}</p>
                </div>
                <div className="bg-gradient-to-br from-green-100 to-green-50 p-3 rounded-xl text-center min-w-[90px] border-2 border-green-200">
                  <div className="text-xs text-green-700 font-bold uppercase">Status</div>
                  <div className={`font-bold capitalize text-lg ${booking.status === 'cancelled' ? 'text-destructive' : 'text-green-600'}`}>
                    {booking.status === 'pending' ? '🔄 Matching' : '✓ Assigned'}
                  </div>
                </div>
              </div>

              {/* Driver Card */}
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-2xl border-2 border-blue-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-700" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-foreground">{driverInfo.name}</p>
                    <p className="text-xs text-muted-foreground">{driverInfo.experience} experience</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-sm">{driverInfo.rating}</span>
                  </div>
                </div>
                <div className="text-xs space-y-1 text-muted-foreground">
                  <p>🚑 {driverInfo.vehicle}</p>
                  <p className="flex items-center gap-1"><BadgeCheck className="w-3 h-3" /> {driverInfo.license}</p>
                </div>
              </div>

              {/* Doctor/Medical Staff Card */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-2xl border-2 border-green-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-green-200 flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-green-700" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-foreground">{doctorInfo.name}</p>
                    <p className="text-xs text-muted-foreground">{doctorInfo.specialty}</p>
                  </div>
                </div>
                <div className="text-xs space-y-1 text-muted-foreground">
                  <p className="flex items-center gap-1"><Award className="w-3 h-3" /> {doctorInfo.qualifications}</p>
                  <p>📊 {doctorInfo.experience} in emergency care</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6 relative pl-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              <div className="relative">
                <div className="absolute -left-[29px] top-1 w-4 h-4 rounded-full border-4 border-white bg-primary shadow-sm" />
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Pickup</p>
                <p className="font-medium">{booking.pickupAddress}</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[29px] top-1 w-4 h-4 rounded-full border-4 border-white bg-destructive shadow-sm" />
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Dropoff</p>
                <p className="font-medium">{booking.dropoffAddress}</p>
              </div>
            </div>

            {/* Contact Actions */}
            <div className="flex gap-3">
              <Button className="flex-1 h-14 rounded-xl text-lg bg-green-600 hover:bg-green-700 shadow-lg shadow-green-600/30">
                <Phone className="w-5 h-5 mr-2" />
                Call Driver
              </Button>
              <Button className="flex-1 h-14 rounded-xl text-lg bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/30">
                <Stethoscope className="w-5 h-5 mr-2" />
                Call Doctor
              </Button>
              {booking.status !== "cancelled" && (
                <Button 
                  variant="outline" 
                  className="flex-1 h-14 rounded-xl text-lg border-2 text-destructive hover:bg-destructive/10"
                  onClick={cancelBooking}
                  disabled={updateBooking.isPending}
                >
                  <ShieldAlert className="w-5 h-5 mr-2" />
                  Cancel
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
