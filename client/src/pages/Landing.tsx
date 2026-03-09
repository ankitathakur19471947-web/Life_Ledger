import { Button } from "@/components/ui/button";
import { Activity, Clock, ShieldCheck, HeartPulse } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col font-sans">
      <header className="h-20 border-b border-border/50 flex items-center justify-between px-6 lg:px-12 bg-white/80 backdrop-blur-md fixed top-0 w-full z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-destructive to-orange-600 flex items-center justify-center shadow-lg shadow-destructive/20 text-white">
            <Activity className="w-6 h-6" />
          </div>
          <span className="font-bold text-2xl tracking-tight text-foreground">LifeLine</span>
        </div>
        <Button 
          onClick={() => window.location.href = "/api/login"}
          className="font-semibold px-8 rounded-full shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-700"
        >
          Login / Sign Up
        </Button>
      </header>

      <main className="flex-1 pt-20">
        <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32 lg:pb-48 px-6 lg:px-12">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-50/80 via-blue-100/30 to-white -z-10" />
          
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
                Emergency  <br/>
                <span className="bg-gradient-to-r from-destructive via-orange-600 to-destructive bg-clip-text text-transparent">Ambulance. Fast.</span>
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-lg">
                Book an ICU, Cardiac, or Basic life support ambulance instantly. Real-time tracking and AI-powered recommendations for critical care.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => window.location.href = "/api/login"}
                  size="lg" 
                  className="bg-gradient-to-r from-destructive to-orange-600 hover:from-destructive/90 hover:to-orange-700 text-white text-lg h-14 px-8 rounded-full shadow-xl shadow-destructive/40 hover:-translate-y-1 transition-all font-bold border-2 border-destructive/50"
                >
                  <HeartPulse className="w-5 h-5 mr-2 animate-pulse" />
                  Book Now - Lives Depend On It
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
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-white/30">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 shadow-lg">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">Avg ETA: 8 Minutes</h3>
                      <p className="text-sm text-gray-600">Nearest vehicle dispatched in seconds</p>
                    </div>
                  </div>
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-300 to-transparent" />
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="text-center"><p className="font-bold text-primary text-lg">24/7</p><p className="text-gray-600">Available</p></div>
                    <div className="text-center"><p className="font-bold text-primary text-lg">ICU+ Staff</p><p className="text-gray-600">Ready</p></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-white px-6 lg:px-12 border-t border-blue-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gradient-blue-to-cyan">Why Choose LifeLine?</h2>
              <p className="mt-4 text-muted-foreground text-lg">The fastest, smartest emergency ambulance service.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Activity, title: "AI-Powered Matching", desc: "Smart AI analyzes patient condition and recommends perfect ambulance type, equipment & certified medical staff." },
                { icon: Clock, title: "Live GPS Tracking", desc: "Track your ambulance in real-time on the map. Get instant ETAs and share location with destination hospitals." },
                { icon: ShieldCheck, title: "Verified Staff & Gear", desc: "All drivers and medics certified. ICU, Cardiac, Neonatal specialists. Full emergency equipment ready." }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ y: 10, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200/50 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-blue-400/20 text-primary flex items-center justify-center mb-6 group-hover:shadow-lg transition-all">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-blue-600/10 via-cyan-600/10 to-blue-600/10 border-2 border-blue-200/50 text-center"
            >
              <h3 className="text-2xl font-bold mb-2 text-primary">Operating in 15+ Cities</h3>
              <p className="text-muted-foreground text-lg">Mumbai, Delhi, Bangalore, Hyderabad, Pune, Ahmedabad, and more coming soon.</p>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
