import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Search, TrendingUp, FileText, Settings, BarChart3, Link } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  seoTopics?: never;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "10 Best Practices for Live Chat Customer Support",
    excerpt: "Master the art of real-time customer engagement with proven strategies that boost satisfaction and conversions.",
    content: `
      <h2>Key Strategies</h2>
      <ul>
        <li>Respond within 30 seconds for optimal engagement</li>
        <li>Use personalization and customer name</li>
        <li>Provide proactive chat invitations</li>
        <li>Maintain consistent brand voice</li>
      </ul>
    `,
    author: "Support Team",
    date: "October 15, 2025",
    readTime: "7 min read",
    category: "Best Practices",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "How AI-Powered Chat Improves Response Times by 60%",
    excerpt: "Discover how intelligent routing and AI assistance help support teams handle more conversations efficiently.",
    content: `
      <h2>AI Benefits</h2>
      <ul>
        <li>Smart routing to right agents</li>
        <li>Automated responses for common queries</li>
        <li>Sentiment analysis for priority handling</li>
        <li>Real-time translation for global support</li>
      </ul>
    `,
    author: "Tech Insights",
    date: "October 8, 2025",
    readTime: "6 min read",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    title: "Multilingual Support: Breaking Language Barriers",
    excerpt: "Learn how offering support in 30+ languages transforms customer experience and expands your global reach.",
    content: `
      <h2>Global Strategy</h2>
      <ul>
        <li>Native speakers for authentic communication</li>
        <li>Cultural awareness training</li>
        <li>24/7 coverage across time zones</li>
        <li>Localized knowledge bases</li>
      </ul>
    `,
    author: "Global Team",
    date: "September 28, 2025",
    readTime: "5 min read",
    category: "Multilingual",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 4,
    title: "Measuring Chat Support Success: Key Metrics That Matter",
    excerpt: "Track CSAT, response times, resolution rates, and conversion metrics to optimize your support strategy.",
    content: `
      <h2>Essential Metrics</h2>
      <ul>
        <li>Customer Satisfaction Score (CSAT)</li>
        <li>First Response Time (FRT)</li>
        <li>Chat-to-conversion rate</li>
        <li>Agent productivity and utilization</li>
      </ul>
    `,
    author: "Analytics Team",
    date: "September 15, 2025",
    readTime: "8 min read",
    category: "Analytics",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 5,
    title: "From Reactive to Proactive: Next-Gen Chat Support",
    excerpt: "Transform your support from answering questions to anticipating needs and driving customer success.",
    content: `
      <h2>Proactive Approach</h2>
      <ul>
        <li>Trigger-based chat invitations</li>
        <li>Predictive customer needs analysis</li>
        <li>Personalized product recommendations</li>
        <li>Follow-up sequences for engagement</li>
      </ul>
    `,
    author: "Strategy Team",
    date: "August 30, 2025",
    readTime: "9 min read",
    category: "Strategy",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: 6,
    title: "Integrating Chat Support with Your E-commerce Platform",
    excerpt: "Seamless integration with Shopify, WooCommerce, and custom platforms to boost conversions.",
    content: `
      <h2>Integration Guide</h2>
      <ul>
        <li>One-click platform integrations</li>
        <li>Real-time order tracking access</li>
        <li>Customer history synchronization</li>
        <li>Automated handoffs to human agents</li>
      </ul>
    `,
    author: "Tech Team",
    date: "August 12, 2025",
    readTime: "8 min read",
    category: "Integration",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80"
  }
];

export const Blog = () => {
  const navigate = useNavigate();

  return (
    <motion.section
      id="blog"
      className="relative py-8 sm:py-10 md:py-12 lg:py-14 bg-transparent text-foreground dark:text-white overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="relative mb-8 sm:mb-12 lg:mb-16 text-left"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-br from-[hsl(var(--gold))] via-[hsl(var(--brand-blue))] to-[hsl(var(--gold))] text-white text-xs sm:text-sm font-semibold rounded-full mb-3 sm:mb-4">
            Expert Insights
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 text-foreground dark:text-white">
            Latest <span className="text-indigo-600 dark:text-indigo-400">Chat Support</span> Insights
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground dark:text-indigo-200 max-w-3xl leading-relaxed">
            Best practices, strategies, and insights to help you deliver exceptional customer experiences through live chat support.
          </p>
        </motion.div>

        {/* Blog Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.1,
                  ease: [0.23, 1, 0.32, 1],
                  type: "spring",
                  stiffness: 100,
                  damping: 20
                }}
                className="group relative bg-white dark:bg-indigo-950/40 border border-slate-200 dark:border-indigo-800/30 text-foreground dark:text-white rounded-2xl overflow-hidden hover:border-indigo-500 dark:hover:border-indigo-600 hover:shadow-[0_12px_35px_-10px_rgba(2,6,23,0.15)] dark:hover:shadow-[0_30px_80px_-20px_rgba(99,102,241,0.4),0_0_40px_rgba(99,102,241,0.2)] transition-all duration-300 cursor-pointer w-full flex flex-col hover:-translate-y-2"
                onClick={() => navigate(`/blog/${post.id}`)}
                whileHover={{ 
                  y: -6, 
                  scale: 1.01,
                  transition: {
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                    mass: 0.5
                  }
                }}
              >
                {/* Hover glow border */}
                <div className="pointer-events-none absolute -inset-px rounded-xl sm:rounded-xl lg:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-[hsl(var(--gold))]/20 via-transparent to-[hsl(var(--brand-blue))]/20" />
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[hsl(217,91%,65%)] to-transparent opacity-60" />
                {/* Image */}
                <div className="relative h-48 sm:h-52 lg:h-56 overflow-hidden flex-shrink-0">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Subtle image gradient for legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                    <span className="px-2.5 py-1 sm:px-3 bg-card dark:bg-[hsl(var(--gold))] text-[hsl(222,47%,20%)] dark:text-white text-[10px] sm:text-xs font-bold rounded-full shadow-sm border border-slate-200/60 dark:border-transparent">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5 lg:p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-[hsl(var(--gold))] dark:text-[hsl(var(--gold))] mb-2 sm:mb-3 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span className="truncate">{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base lg:text-lg font-bold mb-2 sm:mb-3 text-[hsl(222,47%,20%)] dark:text-white transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[hsl(220,30%,50%)] dark:text-white mb-3 sm:mb-4 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-[hsl(240,40%,92%)] dark:border-[hsl(240,30%,35%)]/50">
                    <span className="text-[10px] sm:text-xs text-[hsl(var(--brand-blue))] dark:text-[hsl(var(--brand-blue))] truncate">By {post.author}</span>
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                      <button className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-card dark:bg-white/10 text-[hsl(var(--gold))] dark:text-white border border-[hsl(var(--gold))]/30 dark:border-white/20 hover:bg-gradient-to-r hover:from-[hsl(var(--gold))] hover:to-[hsl(var(--brand-blue))] hover:text-white hover:border-transparent transition-all duration-300 shadow-sm">
                        <span className="hidden sm:inline">Read</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};
