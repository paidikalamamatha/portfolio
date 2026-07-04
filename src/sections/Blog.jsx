import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_POSTS = [
  {
    title: 'Demystifying the Medallion ETL Architecture on Azure Databricks',
    excerpt: 'A comprehensive guide to constructing scalable Bronze, Silver, and Gold pipelines for streaming API data.',
    category: 'Data Engineering',
    date: 'Dec 15, 2025',
    readTime: '6 min read'
  },
  {
    title: 'Ace the AWS Academy Cloud Foundations Certificate',
    excerpt: 'An overview of critical cloud concepts, core infrastructure services, and architectural design methodologies.',
    category: 'Cloud Computing',
    date: 'Nov 02, 2025',
    readTime: '5 min read'
  },
  {
    title: 'Mastering SQL Window Functions for Advanced Analytics',
    excerpt: 'How to leverage PARTITION BY, ROW_NUMBER(), and analytical lead/lag structures for data manipulation.',
    category: 'Data Analytics',
    date: 'Sep 24, 2025',
    readTime: '4 min read'
  }
];

export default function Blog() {
  const handleReadMoreClick = (title) => {
    toast.success(
      <span>
        <strong>"{title}"</strong>
        <br />
        Full integration with Medium / Dev.to is coming soon!
      </span>,
      { duration: 4000 }
    );
  };

  return (
    <section id="blog" className="relative py-24 px-6 md:px-12 bg-[#0F172A]">
      {/* Background lights */}
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-[#22D3EE] uppercase mb-2"
          >
            11 . Technical Insights
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-black text-slate-100 uppercase"
          >
            Latest Articles
          </motion.h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Blog Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {MOCK_POSTS.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-3xl border border-slate-500/10 shadow-2xl p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group hover:border-[#6C63FF]/30 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/10 font-bold">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Clock size={11} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Post Title */}
                <h3 className="text-base md:text-lg font-display font-bold text-slate-100 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 border-t border-slate-500/5 mt-6 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500 flex items-center">
                  <Calendar size={11} className="mr-1" />
                  {post.date}
                </span>

                <button
                  onClick={() => handleReadMoreClick(post.title)}
                  className="flex items-center text-xs font-semibold text-slate-400 hover:text-primary transition-colors cursor-pointer group/btn"
                >
                  <span>Read Article</span>
                  <ArrowRight size={13} className="ml-1 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
