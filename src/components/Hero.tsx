import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Calendar, Sparkles, MessageCircle, Users, Award } from "lucide-react";

export const Hero = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0]);
  const springY = useSpring(y, { stiffness: 100, damping: 30 });

  return (
    <motion.section 
      ref={ref}
      className="relative min-h-screen flex items-center bg-background text-foreground dark:bg-gradient-dark overflow-hidden pt-16 sm:pt-20 md:pt-0"
      style={{ opacity }}
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-4 py-8 sm:py-12 md:py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{ 
              duration: 1, 
              delay: 0.2, 
              ease: [0.25, 0.46, 0.45, 0.94],
              type: "spring",
              stiffness: 100
            }}
            className="relative"
          >
            {/* Decorative accent line */}
            <motion.div
              className="absolute -left-4 top-0 w-1 h-24 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 96, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
            <motion.div 
              className="inline-flex items-center gap-2 mb-4 sm:mb-5 px-4 sm:px-5 py-2 sm:py-2.5 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-full text-xs sm:text-sm font-semibold backdrop-blur-sm"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Sparkles className="w-4 h-4" />
              24/7 Customer Support Excellence
            </motion.div>
            
            <h1 className="text-4xl xs:text-5xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-extrabold mb-5 sm:mb-6 leading-[1.15] tracking-tight text-[hsl(var(--heading-color))] dark:text-white relative">
              Professional <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent relative inline-block">
                Live Chat Support
              </span> Agency
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground dark:text-slate-400 mb-8 sm:mb-10 leading-relaxed max-w-xl font-normal">
              We provide expert live chat support services to businesses worldwide. Our multilingual team delivers exceptional customer experiences 24/7, seamlessly integrating with your platforms to boost satisfaction and drive conversions.
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-3"
            >
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <Button 
                  size="lg"
                  onClick={() => window.location.href = '/book-meeting'}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 rounded-lg font-semibold text-base transition-all hover:scale-[1.02] shadow-lg shadow-blue-500/30"
                  aria-label="Book a free consultation to discuss your chat support needs"
                >
                  <span className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" aria-hidden="true" />
                    <span>Get Started Today</span>
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-6 rounded-lg font-semibold text-base transition-all bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 dark:bg-transparent dark:text-slate-300 dark:border-slate-600 dark:hover:bg-slate-800"
                >
                  View Pricing
                </Button>
              </div>
              
              {/* Trust indicator */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
                className="flex items-center gap-2 text-sm text-slate-400 pt-2"
              >
                <Sparkles className="w-4 h-4 text-blue-400" aria-hidden="true" />
                <span>Free trial period + custom integration support</span>
              </motion.div>
            </motion.div>
          </motion.div>
          
          <motion.div
            className="relative lg:ml-auto mt-8 sm:mt-10 lg:mt-0"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.6, -0.05, 0.01, 0.99] }}
            style={{ perspective: 1200 }}
          >
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, x: 20, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 z-20"
            >
              <motion.div
                animate={{
                  y: [-5, 5, -5],
                  rotate: [-2, 2, -2]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative bg-gradient-to-br from-[hsl(174,62%,57%)] via-[hsl(174,62%,47%)] to-[hsl(174,62%,37%)] text-white px-3 py-2 sm:px-4 sm:py-2.5 rounded-full shadow-[0_10px_30px_-5px_rgba(20,184,166,0.4)] border border-white/20 flex items-center gap-1.5 sm:gap-2 backdrop-blur-sm"
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-50"></div>
                <Award className="w-3 h-3 sm:w-4 sm:h-4 relative z-10" aria-hidden="true" />
                <span className="text-[10px] sm:text-xs font-bold whitespace-nowrap relative z-10">Top Rated</span>
              </motion.div>
            </motion.div>
            
            {/* 3D tilt container */}
            <motion.div
              className="relative rounded-xl md:rounded-2xl overflow-hidden border-2 border-[hsl(174,62%,47%)]/30 group shadow-[0_30px_120px_-30px_hsl(174,62%,47%/0.45)]"
              whileHover={{ rotateX: -6, rotateY: 10 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Layer 1: image */}
              <motion.img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070&auto=format&fit=crop"
                alt="Professional customer support team providing live chat assistance"
                className="w-full h-auto object-cover"
                style={{ transform: "translateZ(20px)" }}
              />

              {/* Layer 2: brand gradient veil */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[hsl(174,62%,47%)/0.25)] via-transparent to-[hsl(271,76%,53%)/0.25)]"
                style={{ transform: "translateZ(30px)" }}
              />

              {/* Layer 3: concentric rings for depth */}
              <motion.div
                className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-gradient-to-br from-[hsl(174,62%,47%)/0.25)] to-[hsl(271,76%,53%)/0.25)] blur-3xl"
                style={{ transform: "translateZ(60px)" }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-gradient-to-tr from-[hsl(271,76%,53%)/0.2)] to-[hsl(174,62%,47%)/0.2)] blur-3xl"
                style={{ transform: "translateZ(40px)" }}
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Layer 4: floating stats card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 md:bottom-6 md:left-6 md:right-6 backdrop-blur-xl bg-gradient-to-br from-[hsl(220,25%,15%)] via-[hsl(220,25%,18%)] to-[hsl(220,25%,20%)] border border-[hsl(174,62%,47%)]/50 rounded-xl p-4 sm:p-5 shadow-2xl"
                style={{ transform: "translateZ(80px)" }}
              >
                <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <motion.div
                      animate={{ y: [-3, 3, -3] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1 text-[hsl(174,62%,67%)] transition-colors" aria-hidden="true" />
                    <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white">10M+</div>
                    <div className="text-[9px] sm:text-[10px] md:text-xs text-white/90 font-medium">Chats Handled</div>
                    </motion.div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.3, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className="text-center border-x border-border/50"
                  >
                    <motion.div
                      animate={{ y: [-3, 3, -3] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                    >
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1 text-[hsl(174,62%,67%)] transition-colors" aria-hidden="true" />
                    <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white">500+</div>
                    <div className="text-[9px] sm:text-[10px] md:text-xs text-white/90 font-medium">Support Agents</div>
                    </motion.div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    className="text-center"
                  >
                    <motion.div
                      animate={{ y: [-3, 3, -3] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                    >
                      <Award className="w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1 text-[hsl(174,62%,67%)] transition-colors" aria-hidden="true" />
                    <div className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white">97%</div>
                    <div className="text-[9px] sm:text-[10px] md:text-xs text-white/90 font-medium">CSAT Score</div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Animated decorative elements */}
            <motion.div 
              className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[hsl(271,76%,53%)]/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              aria-hidden="true"
            />
            <motion.div 
              className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-[hsl(174,62%,47%)]/10 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.1, 0.3, 0.1]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
              aria-hidden="true"
            />
            <motion.div 
              className="absolute top-1/2 -left-4 w-12 h-12 sm:w-16 sm:h-16 bg-[hsl(174,62%,47%)]/10 rounded-full blur-2xl"
              animate={{
                x: [-10, 10, -10],
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
              aria-hidden="true"
            />
          </motion.div>
        </div>
      </div>
      
    </motion.section>
  );
};
