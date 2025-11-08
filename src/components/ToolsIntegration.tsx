import { motion } from "framer-motion";

const tools = [
  { name: "Zendesk", category: "Helpdesk" },
  { name: "Intercom", category: "Live Chat" },
  { name: "Gorgias", category: "Helpdesk" },
  { name: "Freshdesk", category: "Helpdesk" },
  { name: "Help Scout", category: "Helpdesk" },
  { name: "LiveChat", category: "Live Chat" },
  { name: "Crisp", category: "Live Chat" },
  { name: "Tidio", category: "Live Chat" },
  { name: "Drift", category: "Live Chat" },
  { name: "Twilio", category: "Messaging" },
  { name: "WhatsApp Business", category: "Messaging" },
  { name: "Facebook Messenger", category: "Messaging" },
  { name: "Instagram DM", category: "Messaging" },
  { name: "Telegram", category: "Messaging" },
  { name: "Shopify Inbox", category: "Ecom" },
  { name: "HubSpot Service Hub", category: "CRM" },
  { name: "Salesforce Service Cloud", category: "CRM" },
  { name: "Zapier", category: "Automation" },
  { name: "Aircall", category: "Telephony" },
  { name: "Talkdesk", category: "Telephony" }
];

const categories = ["Live Chat", "Helpdesk", "Messaging", "CRM", "Ecom", "Telephony", "Automation"];

export const ToolsIntegration = () => {
  return (
    <motion.section 
      className="relative py-8 sm:py-10 md:py-12 lg:py-14 bg-transparent text-foreground dark:text-white z-60"
      initial={{ opacity: 0, y: 200 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.2, ease: [0.6, -0.05, 0.01, 0.99] }}
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-4">
        <motion.div 
          className="mb-8 sm:mb-10 md:mb-12 lg:mb-16 text-left"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.span 
            className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 bg-gradient-to-br from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-blue))] text-white text-xs sm:text-sm font-bold rounded-full mb-3 sm:mb-4 shadow-[0_8px_24px_-6px_rgba(59,130,246,0.2)] border border-white/10 backdrop-blur-sm relative overflow-hidden"
            whileHover={{ scale: 1.05 }}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-30"></span>
            <span className="relative z-10">Chat Support Integrations</span>
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 px-2 text-foreground dark:text-white leading-tight tracking-tight">
            Seamless <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[hsl(var(--brand-blue))] via-[hsl(var(--brand-blue))] to-[hsl(var(--brand-blue))] bg-clip-text text-transparent bg-[length:200%_100%]">Chat & Messaging Integrations</span>
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[hsl(var(--brand-blue))]/40 to-transparent"></span>
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground dark:text-indigo-200 max-w-2xl px-2">
            We connect your live chat, helpdesk, messaging channels, CRM, and telephony so agents have one streamlined workflow.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            {tools.slice(0, 18).map((tool, index) => (
              <motion.div 
                key={index}
                className="relative bg-white dark:bg-indigo-950/80 border border-slate-300 dark:border-indigo-800/50 text-foreground dark:text-white rounded-xl p-3 sm:p-4 text-center shadow-sm hover:shadow-md hover:border-indigo-500 dark:hover:border-indigo-500 transition-all duration-300 group overflow-hidden"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
                whileHover={{ 
                  y: -4, 
                  scale: 1.03,
                  transition: { type: "spring", stiffness: 400, damping: 25 }
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--brand-blue))]/3 to-[hsl(var(--brand-blue))]/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <p className="text-sm sm:text-base font-bold text-foreground dark:text-white transition-colors relative z-10">
                  {tool.name}
                </p>
                <span className="inline-block mt-2 px-2 py-0.5 text-[10px] sm:text-xs font-semibold bg-slate-100 text-slate-700 dark:bg-indigo-900/30 dark:text-indigo-300 rounded-full border border-slate-300 dark:border-indigo-600/30 relative z-10">
                  {tool.category}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="relative bg-white dark:bg-indigo-950/80 border border-slate-300 dark:border-indigo-800/50 text-foreground dark:text-white rounded-2xl p-6 sm:p-8 md:p-10 text-center overflow-hidden group shadow-sm hover:shadow-md hover:border-indigo-500 dark:hover:border-indigo-500 transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--brand-blue))]/3 to-[hsl(var(--brand-blue))]/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[hsl(var(--brand-blue))]/30 to-transparent"></div>
            <p className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-[hsl(var(--brand-blue))] dark:text-white mb-3 sm:mb-4 relative z-10">
              Using another platform? We adapt.
            </p>
            <p className="text-base sm:text-lg md:text-xl text-foreground dark:text-indigo-200/90 leading-relaxed relative z-10">
              Connect your stack via API or native apps—messaging, helpdesk, CRM, telephony, and more.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};