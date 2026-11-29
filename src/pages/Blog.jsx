import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Search } from 'lucide-react';
import BlogCard from '../components/BlogCard';
import Button from '../components/Button';
import { blogPosts, blogCategories } from '../data/blogPosts';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.title = 'Insights & Blog — Aikyam Group | Real Estate Desk';
  }, []);

  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === 'All Articles' ||
      post.category === selectedCategory ||
      (post.tags && post.tags.includes(selectedCategory));
    const matchesSearch =
      !searchQuery.trim() ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#FAF8F5] text-[#111111]">
      {/* BLOG HERO */}
      <section className="pt-32 pb-12 sm:pb-16 bg-grain">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E] mb-4"
          >
            <span className="w-6 h-[1.5px] bg-[#C49E4E]" />
            From The Real Estate Desk
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.0] tracking-tight max-w-4xl"
          >
            INSIGHTS, LAND STRATEGY &amp;{' '}
            <span className="text-[#C49E4E]">MARKET PERSPECTIVES.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-[#64615B] max-w-2xl leading-relaxed"
          >
            Trends, legal due diligence guides, and portfolio perspectives from the
            Aikyam Group real estate desk.
          </motion.p>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="group grid lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-[#EDE8E0] border border-[#DCD6CC] shadow-sm hover:shadow-xl transition-shadow duration-500"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#111111]">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-[#C49E4E] text-white text-xs font-semibold uppercase tracking-wider">
                Featured • {featuredPost.category}
              </span>
            </div>
            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs text-[#64615B] mb-4">
                  <span>{featuredPost.date}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredPost.readTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#111111] group-hover:text-[#C49E4E] transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#64615B] leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>
              <div className="mt-8">
                <Button
                  to={`/blog/${featuredPost.slug}`}
                  variant="dark"
                  icon={ArrowUpRight}
                >
                  Read Article
                </Button>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* FILTER BAR & ARTICLES GRID */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-10 mb-10 border-b border-[#DCD6CC]">
            <div className="flex flex-wrap gap-2">
              {blogCategories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#111111] text-[#FAF8F5]'
                        : 'bg-[#EDE8E0]/70 text-[#64615B] border border-[#DCD6CC] hover:border-[#111111] hover:text-[#111111]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#64615B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search insights..."
                aria-label="Search blog articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FAF8F5] border border-[#DCD6CC] text-sm text-[#111111] placeholder:text-[#64615B] focus:outline-none focus:border-[#C49E4E]"
              />
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPosts.map((post, idx) => (
                <BlogCard key={post.slug} post={post} index={idx} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-[#EDE8E0]/60 border border-[#DCD6CC] p-12 text-center">
              <p className="font-display text-xl font-bold text-[#111111]">
                No articles match your filter.
              </p>
              <p className="mt-2 text-sm text-[#64615B]">
                Try selecting a different category or clearing your search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Articles');
                  setSearchQuery('');
                }}
                className="mt-5 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-semibold hover:bg-[#C49E4E] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Editorial Bottom Banner */}
          <div className="mt-20 rounded-3xl bg-[#111111] text-[#FAF8F5] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C49E4E]">
                Advisory Mandate
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold mt-2">
                Evaluating a land acquisition or title resolution?
              </h3>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C49E4E] text-white font-semibold text-sm hover:bg-[#A88234] transition-colors shrink-0"
            >
              Speak With Our Team
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
