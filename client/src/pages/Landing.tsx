import { Button } from "@/components/ui/button";
import { Activity, HeartPulse, Shield, Clock, Star, Phone, ChevronDown, Ambulance, Users, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const STATS = [
  { label: "Cities Covered", value: "15+" },
  { label: "Response Time", value: "8 min" },
  { label: "Happy Families", value: "50K+" },
  { label: "Ambulances", value: "500+" },
];

const SERVICES = [
  {
    title: "Basic Life Support",
    desc: "Equipped for non-critical emergencies, patient transfers and routine medical transport.",
    color: "from-blue-500 to-blue-700",
    bg: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop&q=80",
  },
  {
    title: "ICU Ambulance",
    desc: "Advanced life support with full ICU setup, ventilators, and critical care specialists.",
    color: "from-red-500 to-red-700",
    bg: "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=600&auto=format&fit=crop&q=80",
  },
  {
    title: "Cardiac Care",
    desc: "12-lead ECG, defibrillator, cardiac monitors — for heart emergencies.",
    color: "from-orange-500 to-red-600",
    bg: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&auto=format&fit=crop&q=80",
  },
  {
    title: "Neonatal / Baby",
    desc: "Incubators, neonatal ventilators, warmers — for newborns and premature infants.",
    color: "from-pink-400 to-purple-600",
    bg: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&auto=format&fit=crop&q=80",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen font-sans overflow-x-hidden">

      {/* ──────────── HERO SECTION with full-screen background ──────────── */}
      <section className="relative min-h-screen flex flex-col">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=1920&auto=format&fit=crop&q=80"
            alt="Ambulance hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-blue-900/80" />
        </div>

        {/* Navbar */}
        <header className="relative z-20 flex items-center justify-between px-6 lg:px-16 py-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center shadow-lg text-white">
              <Activity className="w-6 h-6" />
            </div>
            <span className="font-extrabold text-2xl text-white tracking-tight">LifeLine</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="tel:102" className="hidden sm:flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors">
              <Phone className="w-4 h-4" /> Emergency: 102
            </a>
            <Button
              onClick={() => window.location.href = "/api/login"}
              className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-6 rounded-full shadow-xl"
            >
              Login / Sign Up
            </Button>
          </div>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pb-24 pt-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/20 border border-red-500/30 text-red-300 font-semibold text-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              24/7 Emergency Ambulance Response
            </div>

            <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight">
              Every Second<br />
              <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                Saves a Life
              </span>
            </h1>

            <p className="text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
              Book ICU, Cardiac, Basic, or Neonatal ambulance instantly. AI-powered dispatch. 
              Real-time GPS tracking. Certified medical staff.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                onClick={() => window.location.href = "/api/login"}
                size="lg"
                className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white text-lg h-16 px-10 rounded-full shadow-2xl shadow-red-500/40 font-bold border-2 border-red-400/40 hover:-translate-y-1 transition-all"
              >
                <HeartPulse className="w-6 h-6 mr-2 animate-pulse" />
                Book Emergency Now
              </Button>
              <a href="tel:102">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white/40 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-lg h-16 px-10 rounded-full font-bold"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call 102
                </Button>
              </a>
            </div>

            {/* Stats bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="grid grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/20"
            >
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-2xl lg:text-3xl font-black text-white">{s.value}</p>
                  <p className="text-xs lg:text-sm text-white/60 mt-1">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-white/60"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* ──────────── SERVICES / AMBULANCE TYPES ──────────── */}
      <section className="py-20 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900">Our Fleet & Services</h2>
            <p className="text-lg text-gray-500 mt-3">Specialized ambulances for every emergency</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s, i) => (
              <motion.div
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2"
                style={{ minHeight: "280px" }}
              >
                <img src={s.bg} alt={s.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className={`absolute inset-0 bg-gradient-to-t ${s.color} opacity-80`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <h3 className="font-bold text-lg">{s.title}</h3>
                  <p className="text-sm text-white/80 mt-1 leading-snug">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── WHY LIFELINE BANNER ──────────── */}
      <section className="relative py-24 px-6">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=1920&auto=format&fit=crop&q=80"
            alt="Medical team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900/85" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto grid md:grid-cols-3 gap-10 text-center text-white">
          {[
            { icon: Clock, label: "8 Min Average ETA", sub: "Fastest response in your city" },
            { icon: Shield, label: "AI-Powered Dispatch", sub: "Right ambulance, right equipment" },
            { icon: Star, label: "5-Star Rated Drivers", sub: "Certified & background-checked" },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                <f.icon className="w-8 h-8 text-blue-300" />
              </div>
              <h3 className="text-xl font-bold">{f.label}</h3>
              <p className="text-white/70">{f.sub}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ──────────── CITIES / COVERAGE ──────────── */}
      <section className="py-20 bg-white px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">Serving 15+ Cities</h2>
          <p className="text-gray-500 mb-10 text-lg">Available across India's top metros and tier-2 cities</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Pune", "Ahmedabad", "Chennai", "Kolkata", "Jaipur", "Surat", "Nagpur", "Lucknow"].map(city => (
              <span key={city} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-50 border-2 border-blue-200 text-blue-700 font-semibold hover:bg-blue-100 transition-colors cursor-pointer">
                <MapPin className="w-4 h-4" /> {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────── FINAL CTA ──────────── */}
      <section className="relative py-24 px-6">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1920&auto=format&fit=crop&q=80"
            alt="Emergency CTA"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-800/90 to-orange-700/90" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center text-white">
          <Ambulance className="w-16 h-16 mx-auto mb-6 text-orange-300" />
          <h2 className="text-4xl lg:text-5xl font-black mb-4">Ready When You Need Us</h2>
          <p className="text-xl text-white/80 mb-8">One tap to book. Track live. Arrive safe.</p>
          <Button
            onClick={() => window.location.href = "/api/login"}
            size="lg"
            className="bg-white text-red-700 hover:bg-red-50 text-xl h-16 px-12 rounded-full font-black shadow-2xl hover:-translate-y-1 transition-all"
          >
            <HeartPulse className="w-6 h-6 mr-2" />
            Get Started — It's Free
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg">LifeLine Ambulance</span>
        </div>
        <p className="text-gray-400 text-sm">© 2026 LifeLine. Emergency Helpline: <a href="tel:102" className="text-blue-400">102</a></p>
      </footer>
    </div>
  );
}
