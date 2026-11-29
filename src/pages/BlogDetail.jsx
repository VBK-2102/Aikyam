import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, Calendar, User, CheckCircle2 } from 'lucide-react';
import Button from '../components/Button';
import BlogCard from '../components/BlogCard';
import { blogPosts } from '../data/blogPosts';

export default function BlogDetail() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} — Aikyam Group Insights`;
    } else {
      document.title = 'Article Not Found — Aikyam Group';
    }
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-[70vh] pt-36 pb-20 px-5 text-center bg-[#FAF8F5]">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111111]">
          Article not found
        </h1>
        <p className="mt-3 text-[#64615B]">
          The insight you&apos;re looking for may have moved or is unavailable.
        </p>
        <div className="mt-7">
          <Button to="/blog" variant="primary" icon={ArrowLeft}>
            Back to Insights
          </Button>
        </div>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-[#FAF8F5] text-[#111111]">
      <article className="pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#64615B] hover:text-[#C49E4E] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Insights
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EDE8E0] border border-[#DCD6CC] text-xs font-semibold uppercase tracking-wider text-[#C49E4E]">
              {post.category}
            </span>

            <h1 className="mt-5 font-display text-3xl sm:text-5xl font-extrabold leading-[1.06] tracking-tight text-[#111111]">
              {post.title}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#64615B] pb-8 border-b border-[#DCD6CC]">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#C49E4E]" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#C49E4E]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#C49E4E]" />
                {post.readTime}
              </span>
            </div>
          </motion.div>

          {/* Featured Image */}
          <div className="mt-8 rounded-[2rem] overflow-hidden border border-[#DCD6CC] aspect-[16/9] bg-[#EDE8E0]">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="mt-10 space-y-6 text-base sm:text-lg text-[#111111]/85 leading-relaxed">
            <p className="text-lg sm:text-xl font-medium text-[#111111] leading-relaxed">
              {post.excerpt}
            </p>

            {post.content.slice(0, 2).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            {post.inlineImage && (
              <figure className="my-10 rounded-3xl overflow-hidden border border-[#DCD6CC] bg-[#EDE8E0]">
                <img
                  src={post.inlineImage}
                  alt={`Visual context for ${post.title}`}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover"
                />
                <figcaption className="px-5 py-3 text-xs text-[#64615B]">
                  Aikyam Group real estate advisory &amp; plotted developments in Bengaluru.
                </figcaption>
              </figure>
            )}

            {post.content.slice(2).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            {post.takeaways && (
              <div className="my-10 rounded-3xl bg-[#EDE8E0] border border-[#DCD6CC] p-7 sm:p-9">
                <h2 className="font-display text-xl font-bold text-[#111111] mb-4">
                  Key Takeaways
                </h2>
                <ul className="space-y-3">
                  {post.takeaways.map((tip) => (
                    <li key={tip} className="flex items-start gap-3 text-sm sm:text-base text-[#111111]/85">
                      <CheckCircle2 className="w-5 h-5 text-[#C49E4E] shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Contact CTA Box */}
          <div className="mt-14 rounded-3xl bg-[#111111] text-[#FAF8F5] p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Need guidance on a land or real estate mandate?
              </h3>
              <p className="mt-1.5 text-sm text-white/75">
                Connect with our Bengaluru advisory team for title, procurement, or project support.
              </p>
            </div>
            <Button to="/contact" variant="primary" icon={ArrowRight}>
              Enquire Now
            </Button>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 sm:py-20 bg-[#EDE8E0]/55 border-t border-[#DCD6CC]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              More From The Desk
            </h2>
            <Link
              to="/blog"
              className="text-xs font-semibold uppercase tracking-wider text-[#C49E4E] hover:text-[#111111] transition-colors"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((rel, idx) => (
              <BlogCard key={rel.slug} post={rel} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
