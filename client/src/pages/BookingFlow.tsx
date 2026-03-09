import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { MapPlaceholder } from "@/components/MapUI";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocation } from "wouter";
import { useCreateBooking } from "@/hooks/use-bookings";
import { useAiRecommendation } from "@/hooks/use-ai";
import { useAuth } from "@/hooks/use-auth";
import { ArrowLeft, Sparkles, Loader2, Ambulance as AmbulanceIcon, ActivitySquare, Hospital, MapPin, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const AMBULANCE_TYPES = ["Basic", "ICU", "Cardiac", "Neonatal"];

const TOP_HOSPITALS = [
  { id: 1, name: "Lilavati Hospital", city: "Mumbai", address: "Bandra, Mumbai", rating: 4.8 },
  { id: 2, name: "Fortis Hospital", city: "Mumbai", address: "Mulund, Mumbai", rating: 4.7 },
  { id: 3, name: "Apollo Hospital", city: "Mumbai", address: "Navi Mumbai", rating: 4.9 },
  { id: 4, name: "Max Healthcare", city: "Mumbai", address: "Thane, Mumbai", rating: 4.6 },
];

export default function BookingFlow() {
  const [step, setStep] = useState(1);
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const createBooking = useCreateBooking();
  const aiRecommend = useAiRecommendation();

  const [formData, setFormData] = useState({
    pickupAddress: "",
    dropoffAddress: "",
    patientCondition: "",
    ambulanceType: "Basic",
    equipment: [] as string[],
    medicalStaff: [] as string[],
  });

  const handleNext = () => setStep((s) => Math.min(s + 1, 3));
  const handleBack = () => {
    if (step === 1) setLocation("/");
    else setStep((s) => s - 1);
  };

  const handleAiSuggest = async () => {
    if (!formData.patientCondition) {
      toast({ title: "Please enter patient condition first", variant: "destructive" });
      return;
    }
    
    try {
      const res = await aiRecommend.mutateAsync({ patientCondition: formData.patientCondition });
      setFormData(prev => ({
        ...prev,
        ambulanceType: res.recommendedType,
        equipment: res.suggestedEquipment,
        medicalStaff: res.suggestedStaff,
      }));
      toast({
        title: "AI Analysis Complete",
        description: `Recommended: ${res.recommendedType} Ambulance`,
      });
      handleNext();
    } catch (err) {
      toast({ title: "Failed to get AI recommendation", variant: "destructive" });
    }
  };

  const handleSubmit = async () => {
    try {
      const booking = await createBooking.mutateAsync({
        userId: user?.id || "guest",
        pickupAddress: formData.pickupAddress,
        dropoffAddress: formData.dropoffAddress,
        patientCondition: formData.patientCondition,
        ambulanceType: formData.ambulanceType,
        equipment: formData.equipment,
        medicalStaff: formData.medicalStaff,
        status: "pending"
      });
      toast({ title: "Booking Confirmed!" });
      setLocation(`/tracking/${booking.id}`);
    } catch (err) {
      toast({ title: "Booking failed", variant: "destructive" });
    }
  };

  return (
    <AppLayout>
      <div className="h-full flex flex-col bg-slate-50 relative">
        {/* Header Map Area */}
        <div className="h-48 relative shrink-0 rounded-b-3xl overflow-hidden shadow-sm">
          <MapPlaceholder />
          <Button 
            variant="secondary" 
            size="icon" 
            className="absolute top-4 left-4 z-20 rounded-full shadow-lg bg-white"
            onClick={handleBack}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </div>

        {/* Form Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-1">Location Details</h2>
                  <p className="text-muted-foreground text-sm">Where do you need the ambulance?</p>
                </div>
                
                <div className="space-y-4 bg-white p-5 rounded-2xl shadow-sm border border-border">
                  <div className="space-y-2">
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> Pickup Location
                    </Label>
                    <Input 
                      placeholder="Current Location / Hospital Name" 
                      className="h-12 bg-slate-50 border-transparent focus-visible:ring-primary/20"
                      value={formData.pickupAddress}
                      onChange={(e) => setFormData({...formData, pickupAddress: e.target.value})}
                    />
                    {/* Quick Hospital Selector */}
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {TOP_HOSPITALS.slice(0, 2).map(h => (
                        <button
                          key={h.id}
                          onClick={() => setFormData({...formData, pickupAddress: h.name})}
                          className="text-xs p-2 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-left transition-colors"
                        >
                          <p className="font-semibold text-foreground">{h.name}</p>
                          <p className="text-muted-foreground">{h.city}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div className="h-px bg-border w-full my-2" />
                  
                  <div className="space-y-2">
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider flex items-center gap-1">
                      <Hospital className="w-3 h-3" /> Destination Hospital
                    </Label>
                    <Input 
                      placeholder="Destination Hospital / Address" 
                      className="h-12 bg-slate-50 border-transparent focus-visible:ring-primary/20"
                      value={formData.dropoffAddress}
                      onChange={(e) => setFormData({...formData, dropoffAddress: e.target.value})}
                    />
                    {/* Hospital Quick Select */}
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {TOP_HOSPITALS.slice(2).map(h => (
                        <button
                          key={h.id}
                          onClick={() => setFormData({...formData, dropoffAddress: h.name})}
                          className="text-xs p-2 rounded-lg bg-green-50 hover:bg-green-100 border border-green-200 text-left transition-colors"
                        >
                          <p className="font-semibold text-foreground">{h.name}</p>
                          <p className="text-muted-foreground">{h.city}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full h-14 rounded-xl text-lg font-semibold shadow-lg shadow-primary/25"
                  onClick={handleNext}
                  disabled={!formData.pickupAddress || !formData.dropoffAddress}
                >
                  Continue
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-1">Patient Condition</h2>
                  <p className="text-muted-foreground text-sm">Help us dispatch the right team.</p>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm border border-border space-y-4">
                  <Textarea 
                    placeholder="Describe the emergency (e.g. Chest pain, difficulty breathing, pregnancy)"
                    className="min-h-[120px] bg-slate-50 border-transparent resize-none text-base p-4 focus-visible:ring-primary/20"
                    value={formData.patientCondition}
                    onChange={(e) => setFormData({...formData, patientCondition: e.target.value})}
                  />
                </div>

                <div className="space-y-3">
                  <Button 
                    className="w-full h-14 rounded-xl text-lg font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-indigo-500/25 border-0"
                    onClick={handleAiSuggest}
                    disabled={aiRecommend.isPending || !formData.patientCondition}
                  >
                    {aiRecommend.isPending ? (
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    ) : (
                      <Sparkles className="w-5 h-5 mr-2" />
                    )}
                    AI Auto-Select Needs
                  </Button>

                  <Button 
                    variant="outline"
                    className="w-full h-14 rounded-xl text-lg font-semibold border-2"
                    onClick={handleNext}
                  >
                    Select Manually
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6 pb-10"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-1">Confirm Details</h2>
                  <p className="text-muted-foreground text-sm">Review vehicle and team assignment.</p>
                </div>

                <div className="space-y-4">
                  <Label className="text-sm font-bold">Ambulance Type</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {AMBULANCE_TYPES.map(type => (
                      <div 
                        key={type}
                        onClick={() => setFormData({...formData, ambulanceType: type})}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          formData.ambulanceType === type 
                            ? 'border-primary bg-primary/5 shadow-md' 
                            : 'border-border bg-white hover:border-primary/30'
                        }`}
                      >
                        <AmbulanceIcon className={`w-6 h-6 mb-2 ${formData.ambulanceType === type ? 'text-primary' : 'text-muted-foreground'}`} />
                        <h4 className="font-semibold">{type}</h4>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl shadow-sm border border-border space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border border-dashed">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <ActivitySquare className="w-4 h-4" /> Recommended Eqpt
                    </span>
                    <span className="font-semibold text-right text-sm">
                      {formData.equipment.length > 0 ? formData.equipment.join(", ") : "Standard"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground font-medium">Estimated Fare</span>
                    <span className="text-2xl font-bold text-primary">₹1,200</span>
                  </div>
                </div>

                <Button 
                  className="w-full h-16 rounded-2xl text-xl font-bold bg-destructive hover:bg-destructive/90 text-white shadow-xl shadow-destructive/30 emergency-pulse border-2 border-destructive/50"
                  onClick={handleSubmit}
                  disabled={createBooking.isPending}
                >
                  {createBooking.isPending ? <Loader2 className="animate-spin w-6 h-6" /> : "Confirm Emergency Booking"}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
}
