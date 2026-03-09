import { Button } from "@/components/ui/button";
import { Activity, Clock, ShieldCheck, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="h-20 border-b border-border/50 flex items-center justify-between px-6 lg:px-12 bg-white/80 backdrop-blur-md fixed top-0 w-full z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-destructive flex items-center justify-center shadow-lg shadow-destructive/20 text-white">
            <Activity className="w-6 h-6" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-foreground">LifeLine</span>
        </div>
        <Button 
          onClick={() => window.location.href = "/api/login"}
          className="font-semibold px-8 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          Login / Sign Up
        </Button>
      </header>

      <main className="flex-1 pt-20">
        <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-48 px-6 lg:px-12">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white -z-10" />
          
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive/10 text-destructive font-semibold text-sm">
                <span className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                Emergency Response App
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                Seconds matter. <br/>
                <span className="text-primary">We save them.</span>
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-lg">
                Book an ICU, Cardiac, or Basic life support ambulance instantly. Real-time tracking and AI-powered recommendations for critical care.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => window.location.href = "/api/login"}
                  size="lg" 
                  className="bg-destructive hover:bg-destructive/90 text-white text-lg h-14 px-8 rounded-full shadow-xl shadow-destructive/25 hover:-translate-y-1 transition-all"
                >
                  <HeartPulse className="w-5 h-5 mr-2" />
                  Emergency Book Now
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border border-border/50"
            >
              {/* landing page hero medical ambulance team */}
              <img 
                src="https://pixabay.com/get/gfe3e380ffdeb8db5d92c094cee031e47a70765ee76cd374d803c04c5566f727ea1fa69599884dd1d054cc4fb627d2a8ec345670e9d63ee5ec8494672764b3da6_1280.jpg" 
                alt="Ambulance Response Team" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              
              {/* Floating feature card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Average ETA 8 Mins</h3>
                    <p className="text-sm text-gray-600">Nearest vehicle dispatched instantly</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-white px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold">Why choose LifeLine?</h2>
              <p className="mt-4 text-muted-foreground text-lg">Built for speed, reliability, and critical care.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Activity, title: "AI-Powered Dispatch", desc: "Our AI assesses patient condition to dispatch the exact type of ambulance and equipment needed." },
                { icon: Clock, title: "Real-Time Tracking", desc: "Track your ambulance live on the map and share the ETA directly with the destination hospital." },
                { icon: ShieldCheck, title: "Certified Staff", desc: "All vehicles are staffed by certified paramedics and equipped with life-saving medical gear." }
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
