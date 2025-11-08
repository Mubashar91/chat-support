import { Button } from "@/components/ui/button";
import { Check, Star, Gift } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

// Constants
const MAX_VA_COUNT = 10;
const BULK_DISCOUNT_THRESHOLD = 3;
const BULK_DISCOUNT_RATE = 0.03;

// TypeScript Interface
interface PricingPlan {
  name: string;
  hours: string;
  price: number;
  setupFee: number;
  features: string[];
  highlighted: boolean;
  badge?: string;
}

const plans: PricingPlan[] = [
  {
    name: "Starter",
    hours: "Business Hours (Mon–Fri, 9–6)",
    price: 1499,
    setupFee: 0,
    features: [
      "1 dedicated chat agent",
      "Up to 1,000 chats/month",
      "First response under 2 minutes",
      "Onboarding + knowledge base setup",
      "Brand‑tone macros & canned replies",
      "Weekly performance report (CSAT, FRT)"
    ],
    highlighted: false
  },
  {
    name: "Pro 24/7",
    hours: "24/7 Coverage (1 channel)",
    price: 3499,
    setupFee: 0,
    badge: "Most Popular",
    features: [
      "2 agents in rotating shifts",
      "Up to 3,000 chats/month",
      "Avg response under 60 seconds",
      "Multilingual add‑on available",
      "Shopify/HubSpot/GA4 integrations",
      "QA reviews + weekly strategy call"
    ],
    highlighted: true
  },
  {
    name: "Enterprise",
    hours: "24/7 Multichannel (Web + WhatsApp + IG + FB)",
    price: 4999,
    setupFee: 0,
    badge: "Best Value",
    features: [
      "4+ agents with dedicated team lead",
      "Up to 8,000 chats/month (fair usage)",
      "Avg response under 30 seconds",
      "30+ languages included",
      "Advanced QA + custom macros",
      "Custom SLAs, dashboards & integrations"
    ],
    highlighted: false
  }
];

export const Pricing = () => {
  const [vaCount, setVaCount] = useState(1);
  
  const calculateDiscount = (count: number) => {
    return count >= BULK_DISCOUNT_THRESHOLD ? BULK_DISCOUNT_RATE : 0;
  };
  
  const discount = calculateDiscount(vaCount);
  const totalPrice = plans.reduce((sum, plan) => sum + plan.price, 0) * vaCount;
  const savings = discount > 0 ? Math.round(totalPrice * discount) : 0;
  
  // Calculate average price per VA per hour
  const avgHoursPerWeek = 20; // Professional plan baseline
  const avgPricePerVA = plans[1].price; // Professional plan price

  return (
    <motion.section 
      id="pricing"
      className="relative py-8 sm:py-12 md:py-16 lg:py-20 bg-transparent text-foreground dark:text-white z-10 overflow-hidden"
      initial={{ opacity: 0, y: 200 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.2, ease: [0.6, -0.05, 0.01, 0.99] }}
    >
      {/* Animated background gradients */}
      <div className="hidden dark:block absolute top-0 left-1/4 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-indigo-500/20 rounded-full blur-[100px] md:blur-[150px]" />
      <div className="hidden dark:block absolute bottom-0 right-1/4 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-purple-500/20 rounded-full blur-[100px] md:blur-[150px]" />
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        <motion.div 
          className="mb-8 sm:mb-10 md:mb-12 lg:mb-16 text-left"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span 
            className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-br from-[hsl(var(--gold))] via-[hsl(var(--brand-blue))] to-[hsl(var(--gold))] text-white text-xs sm:text-sm font-bold rounded-full mb-3 sm:mb-4 shadow-[0_8px_24px_-6px_rgba(59,130,246,0.4)] border border-white/20 backdrop-blur-sm relative overflow-hidden"
            whileHover={{ scale: 1.05 }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-50"></span>
            <span className="relative z-10">Transparent Pricing</span>
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 text-foreground dark:text-white leading-tight tracking-tight">
            Chat Support <span className="heading-gradient">Packages</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground dark:text-indigo-200 max-w-2xl leading-relaxed">
            Choose a plan that fits your business needs. Flexible packages for startups to enterprises. No hidden fees.
          </p>
        </motion.div>

        {/* 15-Minute Free Call Banner */}
        <motion.div
          className="mb-8 sm:mb-10 md:mb-12 max-w-5xl mx-auto"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-blue))] p-[2px] shadow-[0_16px_40px_-12px_rgba(59,130,246,0.35)]">
            <div className="relative rounded-2xl p-6 sm:p-8 bg-white dark:bg-slate-900/90 text-foreground dark:text-white shadow-sm">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
                <div className="text-center sm:text-left">
                  <h3 className="text-xl sm:text-2xl font-bold mb-1 text-foreground dark:text-white">
                    Free 15‑Minute Strategy Call
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground dark:text-indigo-200">
                    Get quick advice on channels, creatives, and tracking before choosing a plan.
                  </p>
                </div>
                <Button 
                  size="lg"
                  className="flex-shrink-0 bg-[hsl(var(--brand-blue))] text-white hover:opacity-90 transition-all duration-300 hover:scale-105 font-semibold shadow-lg px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base border-0"
                  onClick={() => window.location.href = '/book-meeting'}
                >
                  Book Free Call
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Free Trial Banner */}
        <motion.div
          className="mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[hsl(217,91%,60%)] via-[hsl(200,95%,55%)] to-[hsl(187,92%,47%)] p-[2px] shadow-[0_20px_60px_-15px_rgba(59,130,246,0.4)]">
            <div className="relative bg-white dark:bg-slate-900/90 text-foreground dark:text-white rounded-2xl p-6 sm:p-8 md:p-10 shadow-sm">
              {/* Animated background glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-[hsl(217,91%,60%)]/10 via-[hsl(200,95%,55%)]/10 to-[hsl(187,92%,47%)]/10 rounded-2xl" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />
              
              <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
                <div className="flex items-start gap-4 text-center sm:text-left">
                  <motion.div
                    className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[hsl(217,91%,60%)] to-[hsl(187,92%,47%)] rounded-xl flex items-center justify-center shadow-lg"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Gift className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 text-foreground dark:text-white">
                    One Week Free Trial
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground dark:text-indigo-200">
                    New customers get <span className="font-bold text-primary">7 days free</span> on any plan. No credit card required.
                  </p>
                  </div>
                </div>
                <Button 
                  size="lg"
                  className="flex-shrink-0 bg-gradient-to-r from-[hsl(217,91%,60%)] to-[hsl(187,92%,47%)] text-white hover:opacity-90 transition-all duration-300 hover:scale-105 font-semibold shadow-lg px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base border-0"
                  onClick={() => window.location.href = '/book-meeting'}
                >
                  Start Free Trial
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div 
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ 
                y: -8, 
                scale: 1.015,
                transition: { 
                  type: "spring", 
                  stiffness: 400, 
                  damping: 30,
                  mass: 0.5
                }
              }}
            >
              {/* Animated gradient border for highlighted plan */}
              {plan.highlighted && (
                <motion.div
                  className="absolute -inset-0.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 rounded-2xl"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{ backgroundSize: "200% 200%" }}
                />
              )}
              
              <div className={`relative rounded-2xl p-6 sm:p-8 md:p-10 transition-all duration-500 group h-full bg-white dark:bg-slate-900/80 text-foreground dark:text-white border border-slate-300 dark:border-indigo-800/50 hover:border-indigo-500 dark:hover:border-indigo-600 shadow-sm hover:shadow-md dark:hover:shadow-[0_25px_70px_-15px_rgba(99,102,241,0.4),0_0_40px_rgba(99,102,241,0.2)] hover:scale-[1.02] ${plan.highlighted ? 'ring-2 ring-indigo-500/30 dark:shadow-[0_30px_80px_-20px_rgba(99,102,241,0.45)]' : ''}`}>
                {/* Subtle inner hover glow */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/0 via-purple-500/5 to-indigo-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Top accent line with animation */}
                <motion.div 
                  className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl ${
                    plan.highlighted ? 'bg-white/20' : 'bg-gradient-to-r from-transparent via-indigo-500 to-transparent'
                  }`}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              
                {plan.badge && (
                  <motion.div 
                    className="absolute -top-4 right-6 px-4 py-1.5 rounded-full text-xs font-bold shadow-xl flex items-center gap-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                    initial={{ y: -10, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </motion.div>
                    {plan.badge}
                  </motion.div>
                )}
              
                {/* Header */}
                <div className="mb-6 pb-6 border-b border-slate-200 dark:border-current/10 relative z-10">
                  <div className="flex items-baseline gap-1">
                    <h3 className="text-2xl sm:text-3xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300 text-slate-900 dark:text-white">
                      {plan.name}
                    </h3>
                    <motion.span 
                      className="text-5xl sm:text-6xl font-bold tracking-tight text-slate-900 dark:text-white"
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", duration: 0.8, delay: 0.4 }}
                    >
                      ${plan.price}
                    </motion.span>
                    <span className="text-base ml-1 text-slate-600 dark:text-indigo-300">
                      /mo
                    </span>
                  </div>
                  {/* Gradient divider under price */}
                  <div className="h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 rounded-full mt-4 opacity-70" />
                  {plan.setupFee > 0 ? (
                    <p className="text-xs mt-2 text-indigo-300">
                      + ${plan.setupFee} setup fee
                    </p>
                  ) : (
                    <p className="text-xs mt-2 font-semibold flex items-center gap-1 text-foreground dark:text-white">
                      <Check className="w-3.5 h-3.5 text-primary" />
                      No setup fee
                    </p>
                  )}
                </div>
                {/* Features */}
                <ul className="space-y-3 mb-6 relative z-10">
                  {plan.features.map((feature, fIndex) => (
                    <motion.li 
                      key={fIndex} 
                      className="flex items-start gap-2.5"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + fIndex * 0.1 }}
                    >
                      <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 transition-all duration-300 group-hover:scale-110 bg-slate-100 dark:bg-indigo-900/30 border border-slate-300 dark:border-indigo-600/40 group-hover:border-slate-400 dark:group-hover:border-indigo-500/60">
                        <Check className="w-3 h-3 text-slate-700 dark:text-indigo-300" />
                      </div>
                      <span className="text-sm leading-relaxed text-foreground dark:text-white/90">
                        {feature}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  size="lg"
                  onClick={() => window.location.href = '/book-meeting'}
                  className={`w-full relative z-10 font-bold text-base py-6 sm:py-7 rounded-xl transition-all duration-300 group/btn overflow-hidden min-h-[44px] bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-600 text-white hover:opacity-95 hover:scale-105 border-0 ${plan.highlighted ? 'shadow-lg shadow-indigo-600/30' : ''}`}
                  aria-label={`Start free trial for ${plan.name} - ${plan.hours}`}
                >
                  {/* Button shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-700" aria-hidden="true" />
                  <span className="relative">Start Free Trial</span>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p 
    className="text-center text-muted-foreground dark:text-indigo-200 mt-10 sm:mt-12 md:mt-16 lg:mt-20 max-w-3xl mx-auto leading-relaxed text-sm sm:text-base px-4"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.5 }}
  >
    All plans are billed monthly with no long-term contracts. Upgrade or downgrade anytime. Typical turnaround 24–72h depending on volume.
        </motion.p>
      </div>
    </motion.section>
  );
};