import { AppLayout } from "@/components/AppLayout";
import { useBookings, useUpdateBooking } from "@/hooks/use-bookings";
import { Loader2, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Admin() {
  const { data: bookings, isLoading } = useBookings();
  const updateBooking = useUpdateBooking();

  const handleStatusChange = (id: number, status: string) => {
    updateBooking.mutate({ id, status });
  };

  return (
    <AppLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Activity className="text-primary" /> 
          Dispatch Control Center
        </h1>

        {isLoading ? (
          <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div>
        ) : (
          <div className="space-y-4">
            {bookings?.map(booking => (
              <div key={booking.id} className="bg-white p-5 rounded-2xl shadow-sm border border-border">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-lg">Booking #{booking.id}</h3>
                    <p className="text-sm text-muted-foreground">{new Date(booking.createdAt!).toLocaleString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    booking.status === 'active' ? 'bg-blue-100 text-blue-700' :
                    booking.status === 'completed' ? 'bg-green-100 text-green-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {booking.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div>
                    <span className="text-muted-foreground block text-xs uppercase font-bold">Type</span>
                    <span className="font-medium">{booking.ambulanceType}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block text-xs uppercase font-bold">Condition</span>
                    <span className="font-medium truncate block">{booking.patientCondition || "N/A"}</span>
                  </div>
                </div>

                <div className="flex gap-2 border-t border-border pt-4">
                  {booking.status === 'pending' && (
                    <Button size="sm" className="flex-1" onClick={() => handleStatusChange(booking.id, 'active')}>
                      Dispatch Ambulance
                    </Button>
                  )}
                  {booking.status === 'active' && (
                    <Button size="sm" variant="outline" className="flex-1 border-green-500 text-green-600 hover:bg-green-50" onClick={() => handleStatusChange(booking.id, 'completed')}>
                      Mark Completed
                    </Button>
                  )}
                  {(booking.status === 'pending' || booking.status === 'active') && (
                    <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10" onClick={() => handleStatusChange(booking.id, 'cancelled')}>
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            ))}
            
            {bookings?.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No active bookings.
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
