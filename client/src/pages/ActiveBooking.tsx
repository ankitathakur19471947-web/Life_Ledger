import { useParams } from "wouter";
import { AppLayout } from "@/components/AppLayout";
import { useBooking, useUpdateBooking } from "@/hooks/use-bookings";
import { MapPlaceholder } from "@/components/MapUI";
import { Loader2, Phone, ShieldAlert, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ActiveBooking() {
  const { id } = useParams();
  const { data: booking, isLoading } = useBooking(Number(id));
  const updateBooking = useUpdateBooking();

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
            className="bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 pointer-events-auto"
          >
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="font-bold text-xl">{booking.ambulanceType} Ambulance</h4>
                <p className="text-muted-foreground">{booking.equipment?.join(", ")}</p>
              </div>
              <div className="bg-slate-100 p-2 rounded-lg text-center min-w-[80px]">
                <div className="text-xs text-muted-foreground font-semibold uppercase">Status</div>
                <div className={`font-bold capitalize ${booking.status === 'cancelled' ? 'text-destructive' : 'text-green-600'}`}>
                  {booking.status}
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

            <div className="flex gap-3">
              <Button className="flex-1 h-14 rounded-xl text-lg bg-green-600 hover:bg-green-700">
                <Phone className="w-5 h-5 mr-2" />
                Driver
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
