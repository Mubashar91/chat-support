import { Shield, Clock, Users, Lock } from "lucide-react";
import { motion } from "framer-motion";

const values = [
  {
    icon: Shield,
    title: "70% Cost Reduction",
    description: "Guaranteed in most cases"
  },
  {
    icon: Users,
    title: "Native German Quality Control",
    description: "Direct oversight by native speakers"
  },
  {
    icon: Clock,
    title: "24h Replacement Guarantee",
    description: "Seamless continuity assured"
  },
  {
    icon: Lock,
    title: "Full Confidentiality & NDAs",
    description: "Your data stays secure"
  }
];

export const ValueProposition = () => {
  return (
    <motion.section 
      className="relative py-8 sm:py-10 md:py-12 lg:py-14 bg-transparent text-foreground dark:text-white z-10"
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99] }}
    >
      
      <div className="container mx-auto px-4">
        <motion.div 
          className="mb-16 text-left"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground dark:text-white">
            Why <span className="text-indigo-600 dark:text-indigo-400">200+</span> Brands Choose Our SMM Team
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {values.map((value, index) => (
            <motion.div 
              key={index}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 text-white border-2 border-indigo-800/50 hover:border-indigo-600 hover:shadow-[0_20px_60px_-15px_rgba(99,102,241,0.4)] transition-all duration-500 hover:-translate-y-3"
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15, 
                ease: [0.6, -0.05, 0.01, 0.99] 
              }}
            >
              {/* Shine effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-800/30 via-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative">
                <div className="mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-700 text-white ring-1 ring-indigo-500/30 group-hover:scale-110 transition-all duration-500 shadow-[0_18px_40px_-12px_rgba(99,102,241,0.6)]">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-indigo-100 leading-relaxed">
                  {value.description}
                </p>
              </div>
              
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-indigo-700/0 group-hover:border-indigo-500/50 rounded-tr-2xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};