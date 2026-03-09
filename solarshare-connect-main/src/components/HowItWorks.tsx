import { motion } from "framer-motion";
import { SunMedium, Search, Zap } from "lucide-react";

const steps = [
  { icon: SunMedium, title: "Register Your Panels", desc: "Producers register their solar panels and set available capacity for sharing.", color: "solar-gradient" },
  { icon: Search, title: "Search Nearby Sources", desc: "Consumers search for nearby solar energy producers using the interactive map.", color: "green-gradient" },
  { icon: Zap, title: "Request Energy", desc: "Send energy requests to nearby producers and start sharing clean solar power.", color: "solar-gradient" },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            How It <span className="text-gradient-green">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">Three simple steps to start sharing solar energy in your community.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card rounded-3xl p-8 text-center hover:shadow-xl transition-shadow"
            >
              <div className="relative mb-6">
                <span className="absolute -top-2 -left-2 font-display text-6xl font-bold text-muted/60">{i + 1}</span>
                <div className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mx-auto relative z-10`}>
                  <step.icon className="w-8 h-8 text-primary-foreground" />
                </div>
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
