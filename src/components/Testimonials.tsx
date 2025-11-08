import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Emma Rodriguez",
    company: "Luxe Beauty Co.",
    role: "Head of Customer Support",
    content: "First Response Time dropped from 3m 40s to 58s in week one. CSAT holds at 96% with consistent tone and branded macros.",
    rating: 5
  },
  {
    name: "David Chen",
    company: "Peak Performance",
    role: "COO",
    content: "24/7 coverage with clear SLAs. We now hit >99% within 2 minutes and escalations are routed perfectly to our tier-2 team.",
    rating: 5
  },
  {
    name: "Sophie Martens",
    company: "Urban Eats",
    role: "Ecommerce Director",
    content: "Pre‑sale chat nudges increased checkout conversion 17%. Order status deflection reduced email tickets by 41%.",
    rating: 5
  },
  {
    name: "Aarav Patel",
    company: "Nimbus SaaS",
    role: "Support Operations Manager",
    content: "Playbooks and QA reviews turned our help center into answers. Bot + agent handoff now feels seamless for users.",
    rating: 5
  },
  {
    name: "Maya Thompson",
    company: "Evergreen Health",
    role: "VP, Customer Experience",
    content: "Multilingual agents cover EN/ES/FR. NPS is up 12 points and weekend response quality finally matches weekdays.",
    rating: 5
  },
  {
    name: "Lucas Nguyen",
    company: "HomeNest",
    role: "Head of Growth",
    content: "Proactive chat on PDPs surfaces the right offer. Return‑to‑cart campaigns through chat recovered thousands in lost revenue.",
    rating: 5
  }
];

export const Testimonials = () => {
  return (
    <motion.section 
      id="testimonials"
      className="relative py-8 sm:py-10 md:py-12 lg:py-14 bg-transparent text-foreground dark:text-white z-40"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-4">
        <motion.div 
          className="mb-8 sm:mb-10 md:mb-12 lg:mb-16 text-left"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-foreground dark:text-white leading-tight tracking-tight px-2">
            Real Results from <span className="text-indigo-600 dark:text-indigo-400">Growth Teams</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground dark:text-indigo-200 max-w-2xl px-2">
            Real results—lower CPA, higher ROAS, and faster learning loops across Google, Meta, TikTok, Snapchat, LinkedIn, and X.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 max-w-6xl mx-auto mb-8 sm:mb-10 md:mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              className="relative bg-white dark:bg-indigo-950/40 border border-slate-300 dark:border-indigo-800/30 text-foreground dark:text-white rounded-xl p-5 sm:p-6 md:p-8 hover:border-indigo-500 dark:hover:border-indigo-600 shadow-sm hover:shadow-md dark:hover:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.4),0_0_30px_rgba(99,102,241,0.2)] transition-all duration-300 hover:-translate-y-2 group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.12, 
                ease: [0.23, 1, 0.32, 1],
                type: "spring",
                stiffness: 100,
                damping: 20
              }}
              whileHover={{
                y: -6,
                scale: 1.01,
                transition: {
                  type: "spring",
                  stiffness: 400,
                  damping: 30
                }
              }}
            >
              <div className="flex gap-1 mb-3 sm:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.1 * i, type: "spring", stiffness: 200 }}
                  >
                    <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-indigo-400 text-indigo-400 drop-shadow-[0_2px_4px_rgba(99,102,241,0.4)]" />
                  </motion.div>
                ))}
              </div>
              
              <p className="text-sm sm:text-base text-card-foreground/90 dark:text-white/90 mb-4 sm:mb-5 md:mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="border-t border-slate-200 dark:border-indigo-800/50 pt-3 sm:pt-4">
                <p className="text-sm sm:text-base font-bold text-foreground dark:text-white">{testimonial.name}</p>
                <p className="text-xs sm:text-sm text-muted-foreground dark:text-indigo-200">{testimonial.role}</p>
                <p className="text-xs sm:text-sm text-muted-foreground dark:text-indigo-200">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="relative bg-white dark:bg-indigo-950/40 border border-slate-300 dark:border-indigo-800/30 text-foreground dark:text-white rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 max-w-5xl mx-auto hover:border-indigo-500 dark:hover:border-indigo-600 shadow-sm hover:shadow-md dark:hover:shadow-[0_25px_70px_-15px_rgba(99,102,241,0.4),0_0_40px_rgba(99,102,241,0.2)] transition-all duration-300 overflow-hidden group"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        >
          <div className="text-left">
            <span className="inline-block px-3 py-1 bg-indigo-900/50 text-indigo-300 text-xs sm:text-sm font-semibold rounded-full mb-3 sm:mb-4">
              Success Story
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-white">
              Case Study: <span className="text-primary">3.4x ROAS Scaling Across Channels</span>
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-indigo-200 mb-5 sm:mb-6 leading-relaxed max-w-3xl">
              See how we combined PMAX + Meta creative testing to scale budget while improving CPA—validated in GA4.
            </p>
            <Button size="lg" className="w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[hsl(var(--gold))] to-[hsl(var(--brand-blue))] text-white hover:opacity-95 transition-all duration-300 hover:scale-105 font-semibold border-0">
              View Full Case Study
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};