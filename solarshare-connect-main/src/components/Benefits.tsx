import { motion } from "framer-motion";
import { Leaf, Users, BatteryCharging } from "lucide-react";

const benefits = [
  { icon: Leaf, title: "Sustainable Sharing", desc: "Share excess solar energy instead of wasting it. Every kilowatt counts towards a greener planet." },
  { icon: Users, title: "Community Powered", desc: "Build local energy networks. Neighbors helping neighbors with clean, renewable electricity." },
  { icon: BatteryCharging, title: "Reduce Waste", desc: "Excess solar power no longer goes unused. Match supply with demand in your local area." },
];

export default function Benefits() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Why <span className="text-gradient-solar">SolarSetu?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">A smarter way to share renewable energy within your community.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group glass-card rounded-3xl p-8 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-2xl green-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <b.icon className="w-7 h-7 text-secondary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
