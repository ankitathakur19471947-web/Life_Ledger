import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocation } from "wouter";
import { useCreateBooking } from "@/hooks/use-bookings";
import { useAiRecommendation } from "@/hooks/use-ai";
import { useAuth } from "@/hooks/use-auth";
import {
  ArrowLeft, Sparkles, Loader2, ActivitySquare,
  MapPin, Hospital, Check, ChevronRight, HeartPulse, Ambulance
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const AMBULANCE_TYPES = [
  {
    type: "Basic",
    desc: "Non-critical transport",
    fare: "₹800",
    img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=300&auto=format&fit=crop&q=80",
    color: "from-green-500 to-teal-600",
    tag: "Economy",
  },
  {
    type: "ICU",
    desc: "Full intensive care setup",
    fare: "₹2,500",
    img: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=300&auto=format&fit=crop&q=80",
    color: "from-blue-600 to-blue-800",
    tag: "Advanced",
  },
  {
    type: "Cardiac",
    desc: "ECG & cardiac monitors",
    fare: "₹3,200",
    img: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=300&auto=format&fit=crop&q=80",
    color: "from-red-500 to-red-700",
    tag: "Specialist",
  },
  {
    type: "Neonatal",
    desc: "Newborn & baby transport",
    fare: "₹4,000",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=300&auto=format&fit=crop&q=80",
    color: "from-pink-400 to-purple-600",
    tag: "Baby Care",
  },
];

const TOP_HOSPITALS = [
  { id: 1, name: "Lilavati Hospital", area: "Bandra" },
  { id: 2, name: "Fortis Hospital", area: "Mulund" },
  { id: 3, name: "Apollo Hospital", area: "Navi Mumbai" },
  { id: 4, name: "Max Healthcare", area: "Thane" },
];

const STEP_BG = [
  "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&auto=format&fit=crop&q=80",
];

const STEP_LABELS = ["Location", "Condition", "Confirm"];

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
      toast({ title: "AI Analysis Complete ✨", description: `Recommended: ${res.recommendedType} Ambulance` });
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
        status: "pending",
      });
      toast({ title: "Booking Confirmed! 🚑", description: "Ambulance dispatched to your location" });
      setLocation(`/tracking/${booking.id}`);
    } catch (err) {
      toast({ title: "Booking failed", variant: "destructive" });
    }
  };

  const selectedAmbulance = AMBULANCE_TYPES.find(a => a.type === formData.ambulanceType) || AMBULANCE_TYPES[0];

  return (
    <AppLayout>
      <div className="flex flex-col min-h-full bg-gray-50">

        {/* ── HERO IMAGE HEADER ── */}
        <div className="relative h-52 shrink-0">
          <img
            src={STEP_BG[step - 1]}
            alt="Step background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70" />

          {/* Back button */}
          <button
            onClick={handleBack}
            className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            data-testid="button-back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Step title */}
          <div className="absolute bottom-6 left-5 right-5 z-10 text-white">
            <p className="text-sm font-semibold text-white/70 mb-1">Step {step} of 3</p>
            <h2 className="text-2xl font-black">
              {step === 1 && "📍 Location Details"}
              {step === 2 && "🏥 Patient Condition"}
              {step === 3 && "✅ Confirm Booking"}
            </h2>
            <p className="text-sm text-white/70">
              {step === 1 && "Where do you need the ambulance?"}
              {step === 2 && "Help us dispatch the right team"}
              {step === 3 && "Review vehicle and team assignment"}
            </p>
          </div>

          {/* Progress dots */}
          <div className="absolute top-5 right-5 flex gap-2">
            {STEP_LABELS.map((label, i) => (
              <div key={i} className={`flex items-center gap-1.5 ${i < step ? "opacity-100" : "opacity-40"}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                  i + 1 < step ? "bg-green-500 border-green-400 text-white" :
                  i + 1 === step ? "bg-white border-white text-blue-700" :
                  "bg-white/20 border-white/40 text-white"
                }`}>
                  {i + 1 < step ? <Check className="w-4 h-4" /> : i + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── FORM CONTENT ── */}
        <div className="flex-1 p-5 -mt-4 relative z-10">
          <AnimatePresence mode="wait">

            {/* STEP 1: LOCATION */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                className="space-y-4"
              >
                <div className="bg-white rounded-3xl shadow-lg p-5 space-y-5">
                  {/* Pickup */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-xs font-black text-gray-500 uppercase tracking-wider">
                      <div className="w-3 h-3 rounded-full bg-blue-500" />
                      Pickup Location
                    </Label>
                    <Input
                      placeholder="Current Location / Hospital Name"
                      className="h-12 rounded-xl bg-blue-50 border-2 border-blue-100 focus-visible:ring-blue-400"
                      value={formData.pickupAddress}
                      onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                      data-testid="input-pickup"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      {TOP_HOSPITALS.slice(0, 2).map(h => (
                        <button
                          key={h.id}
                          onClick={() => setFormData({ ...formData, pickupAddress: `${h.name}, ${h.area}` })}
                          className="text-left text-xs p-3 rounded-xl bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 transition-colors"
                          data-testid={`button-pickup-hospital-${h.id}`}
                        >
                          <p className="font-bold text-blue-800">🏥 {h.name}</p>
                          <p className="text-gray-500">{h.area}, Mumbai</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-gray-100" />
                    <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 rotate-90 text-gray-400" />
                    </div>
                    <div className="flex-1 h-px bg-gray-100" />
                  </div>

                  {/* Dropoff */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2 text-xs font-black text-gray-500 uppercase tracking-wider">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      Destination Hospital
                    </Label>
                    <Input
                      placeholder="Destination Hospital / Address"
                      className="h-12 rounded-xl bg-red-50 border-2 border-red-100 focus-visible:ring-red-400"
                      value={formData.dropoffAddress}
                      onChange={(e) => setFormData({ ...formData, dropoffAddress: e.target.value })}
                      data-testid="input-dropoff"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      {TOP_HOSPITALS.slice(2).map(h => (
                        <button
                          key={h.id}
                          onClick={() => setFormData({ ...formData, dropoffAddress: `${h.name}, ${h.area}` })}
                          className="text-left text-xs p-3 rounded-xl bg-red-50 hover:bg-red-100 border-2 border-red-200 transition-colors"
                          data-testid={`button-dropoff-hospital-${h.id}`}
                        >
                          <p className="font-bold text-red-800">🏥 {h.name}</p>
                          <p className="text-gray-500">{h.area}, Mumbai</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full h-14 rounded-2xl text-lg font-bold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-xl shadow-blue-500/30"
                  onClick={handleNext}
                  disabled={!formData.pickupAddress || !formData.dropoffAddress}
                  data-testid="button-continue-step1"
                >
                  Continue <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
              </motion.div>
            )}

            {/* STEP 2: PATIENT CONDITION */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                className="space-y-4"
              >
                {/* Quick select symptoms */}
                <div className="bg-white rounded-3xl shadow-lg p-5">
                  <p className="text-xs font-black text-gray-500 uppercase mb-3">Common Emergencies — Tap to Select</p>
                  <div className="flex flex-wrap gap-2">
                    {["Chest Pain", "Difficulty Breathing", "Pregnancy", "Accident / Trauma", "Stroke", "Unconscious", "Newborn Emergency", "Cardiac Arrest"].map(sym => (
                      <button
                        key={sym}
                        onClick={() => setFormData({ ...formData, patientCondition: formData.patientCondition ? `${formData.patientCondition}, ${sym}` : sym })}
                        className="text-xs px-3 py-1.5 rounded-full bg-blue-50 border-2 border-blue-200 text-blue-700 font-semibold hover:bg-blue-100 transition-colors"
                        data-testid={`button-symptom-${sym.replace(/\s+/g, '-')}`}
                      >
                        {sym}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-3xl shadow-lg p-5">
                  <Label className="text-xs font-black text-gray-500 uppercase mb-2 block">Describe the Emergency</Label>
                  <Textarea
                    placeholder="e.g. Patient is 65 years old, severe chest pain radiating to left arm, sweating profusely..."
                    className="min-h-[130px] bg-gray-50 border-2 border-gray-200 rounded-xl resize-none text-sm focus-visible:ring-blue-400"
                    value={formData.patientCondition}
                    onChange={(e) => setFormData({ ...formData, patientCondition: e.target.value })}
                    data-testid="textarea-patient-condition"
                  />
                </div>

                <div className="space-y-3">
                  <Button
                    className="w-full h-14 rounded-2xl text-lg font-bold bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-xl shadow-indigo-500/30 border-0"
                    onClick={handleAiSuggest}
                    disabled={aiRecommend.isPending || !formData.patientCondition}
                    data-testid="button-ai-suggest"
                  >
                    {aiRecommend.isPending ? (
                      <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Analyzing...</>
                    ) : (
                      <><Sparkles className="w-5 h-5 mr-2" /> AI Auto-Select Needs</>
                    )}
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full h-14 rounded-2xl text-lg font-bold border-2 border-gray-200"
                    onClick={handleNext}
                    data-testid="button-select-manually"
                  >
                    Select Manually
                  </Button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: CONFIRM */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                className="space-y-4 pb-6"
              >
                {/* Ambulance type cards */}
                <div>
                  <p className="text-xs font-black text-gray-500 uppercase mb-3">Select Ambulance Type</p>
                  <div className="grid grid-cols-2 gap-3">
                    {AMBULANCE_TYPES.map((a) => (
                      <div
                        key={a.type}
                        onClick={() => setFormData({ ...formData, ambulanceType: a.type })}
                        className={`relative rounded-2xl overflow-hidden cursor-pointer transition-all ${
                          formData.ambulanceType === a.type ? "ring-4 ring-blue-500 scale-[1.02]" : "ring-2 ring-gray-200 hover:ring-blue-300"
                        }`}
                        style={{ minHeight: "110px" }}
                        data-testid={`card-ambulance-${a.type}`}
                      >
                        <img src={a.img} alt={a.type} className="absolute inset-0 w-full h-full object-cover" />
                        <div className={`absolute inset-0 bg-gradient-to-t ${a.color} opacity-70`} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        {formData.ambulanceType === a.type && (
                          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-lg">
                            <Check className="w-4 h-4 text-blue-600" />
                          </div>
                        )}
                        <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                          <div className="text-[10px] font-bold bg-white/20 px-1.5 py-0.5 rounded-full w-fit">{a.tag}</div>
                          <h4 className="font-bold text-sm mt-1">{a.type}</h4>
                          <p className="text-[11px] text-white/80">{a.desc}</p>
                          <p className="text-sm font-black mt-0.5">{a.fare}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Summary card */}
                <div className="bg-white rounded-3xl shadow-lg p-5 space-y-3">
                  <h4 className="font-bold text-gray-700">Booking Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex gap-2 items-start">
                      <div className="w-4 h-4 rounded-full bg-blue-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-gray-400 font-semibold">PICKUP</p>
                        <p className="font-semibold text-gray-800">{formData.pickupAddress}</p>
                      </div>
                    </div>
                    <div className="w-px h-4 bg-gray-200 ml-2" />
                    <div className="flex gap-2 items-start">
                      <div className="w-4 h-4 rounded-full bg-red-500 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-xs text-gray-400 font-semibold">DROP</p>
                        <p className="font-semibold text-gray-800">{formData.dropoffAddress}</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-px bg-gray-100" />
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase">Equipment</p>
                      <p className="text-sm font-semibold">{formData.equipment.length > 0 ? formData.equipment.join(", ") : "Standard"}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400 font-semibold uppercase">Est. Fare</p>
                      <p className="text-2xl font-black text-blue-600">{selectedAmbulance.fare}</p>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full h-16 rounded-2xl text-xl font-black bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white shadow-2xl shadow-red-500/40 emergency-pulse border-2 border-red-400/30"
                  onClick={handleSubmit}
                  disabled={createBooking.isPending}
                  data-testid="button-confirm-booking"
                >
                  {createBooking.isPending ? (
                    <Loader2 className="animate-spin w-6 h-6" />
                  ) : (
                    <><HeartPulse className="w-6 h-6 mr-2 animate-pulse" /> Confirm Emergency Booking</>
                  )}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
}
