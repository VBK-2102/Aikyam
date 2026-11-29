import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';

export default function BlogCard({ post, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-3xl overflow-hidden bg-[#EDE8E0]/60 border border-[#DCD6CC] flex flex-col justify-between transition-all duration-400 hover:bg-[#EDE8E0] hover:shadow-xl"
    >
      <Link to={`/blog/${post.slug}`} className="flex flex-col h-full focus:outline-none">
        <div className="relative aspect-[16/10] overflow-hidden bg-[#111111]">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FAF8F5]/95 text-[#111111] text-[11px] font-semibold uppercase tracking-wider">
            {post.category}
          </span>
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#64615B] mb-3">
              <span>{post.date}</span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-[#111111] leading-snug tracking-tight group-hover:text-[#C49E4E] transition-colors">
              {post.title}
            </h3>

            <p className="mt-3 text-sm text-[#64615B] leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#DCD6CC] flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#111111] group-hover:text-[#C49E4E] transition-colors">
            <span>Read Article</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
